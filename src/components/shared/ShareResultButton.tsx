import { useEffect, useState } from 'react';
import { shareResultImage, type ShareCardPayload } from '../../lib/share-result-image';
import { gaEvent, gaEventOnce } from '@/lib/analytics/ga-event';
import ResultToolLink from './ResultToolLink';
import { LikeBurst } from '../motion/ResultMotion';
import { offerResultLabel } from '@/lib/user/test-results';
import MapSavedStrip from './MapSavedStrip';

type Locale = 'en' | 'ko' | 'ja' | 'zh' | 'fr' | 'es';

interface Props {
  locale: string;
  heading: string;
  resultTitle: string;
  emoji?: string;
  description?: string;
  symbolSrc?: string;
  visual?: ShareCardPayload['visual'];
  analyticsId?: string;
  // Fired on click, before the (async) image work — lets callers with no
  // local share()/writeResultHash of their own (MBTI, Natal chart) still
  // measure a share-button click. Optional so other callers are unaffected.
  onShareClick?: () => void;
}

const LABELS: Record<Locale, { share: string; working: string; downloaded: string; failed: string; like: string; liked: string }> = {
  ko: { share: '결과 이미지 저장·공유', working: '이미지 만드는 중…', downloaded: '이미지를 저장했어요!', failed: '이미지 생성에 실패했어요', like: '결과가 마음에 들어요', liked: '마음에 들어요' },
  en: { share: 'Save & share result image', working: 'Creating image…', downloaded: 'Image saved!', failed: 'Could not create image', like: 'I like this result', liked: 'Liked' },
  ja: { share: '結果画像を保存・共有', working: '画像を作成中…', downloaded: '画像を保存しました!', failed: '画像の作成に失敗しました', like: 'この結果が気に入った', liked: '気に入りました' },
  zh: { share: '保存·分享结果图片', working: '正在生成图片…', downloaded: '图片已保存!', failed: '图片生成失败', like: '喜欢这个结果', liked: '已喜欢' },
  fr: { share: 'Enregistrer et partager l’image', working: 'Création de l’image…', downloaded: 'Image enregistrée !', failed: 'Échec de la création', like: 'J’aime ce résultat', liked: 'Aimé' },
  es: { share: 'Guardar y compartir imagen', working: 'Creando imagen…', downloaded: '¡Imagen guardada!', failed: 'No se pudo crear la imagen', like: 'Me gusta este resultado', liked: 'Me gusta' },
};

export default function ShareResultButton({ locale, heading, resultTitle, emoji, description, symbolSrc, visual, analyticsId, onShareClick }: Props) {
  const t = LABELS[(locale as Locale)] ?? LABELS.en;
  const [state, setState] = useState<'idle' | 'working' | 'done' | 'error'>('idle');
  // 2026-12-02: 좋아요는 결과가 보이는 모든 검사에 한 번만 둬요. test_id는 아래 완료 이벤트와 같은 경로 기준이에요.
  const [pathId, setPathId] = useState('');

  // 2026-11-03: this button only renders once a result is on screen, in ~114
  // test components. Its mount is the page-level test_completed fallback for
  // the components that never fire their own (see ga-event.ts gaEventOnce).
  useEffect(() => {
    const timer = window.setTimeout(() => {
      // Path-derived on purpose: TestPlayBeacon's test_started fallback uses the
      // same id, so the two fallback events pair up in GA4.
      const testId = location.pathname.replace(/^\/(?:en|ko|ja|zh|fr|es)(?=\/|$)/, '').replace(/^\/+|\/+$/g, '');
      if (testId) gaEventOnce('test_completed', { test_id: testId, funnel_source: 'page' });
      setPathId(testId);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  // 2026-12-15: name the just-recorded result ("done" → this title) on 나의 지도.
  useEffect(() => {
    if (resultTitle) offerResultLabel(resultTitle, { heading, sourcePath: window.location.pathname });
  }, [resultTitle, heading]);

  const onShare = async () => {
    if (state === 'working') return;
    onShareClick?.();
    if (analyticsId) gaEvent('share_click', { test_id: analyticsId, share_surface: 'image' });
    setState('working');
    const payload: ShareCardPayload = {
      heading,
      resultTitle,
      emoji,
      description,
      symbolSrc,
      visual,
      url: typeof location !== 'undefined'
        ? `oiyo.net${location.pathname.replace(/\/$/, '')}`
        : 'oiyo.net',
    };
    try {
      const outcome = await shareResultImage(payload);
      if (analyticsId) gaEvent('share_completed', { test_id: analyticsId, share_surface: 'image', share_outcome: outcome });
      setState('done');
      setTimeout(() => setState('idle'), 2500);
    } catch {
      setState('error');
      setTimeout(() => setState('idle'), 2500);
    }
  };

  return (
    <>
    <MapSavedStrip locale={locale} />
    <div className="mt-3 text-center">
      <LikeBurst testId={analyticsId ?? pathId} result={resultTitle} label={t.like} doneLabel={t.liked} />
    </div>
    {/* 2026-12-02: 공유 티켓 모양(절취선·반달 홈). 스타일은 global.css "Result motion".
        2026-12-14: 결과 아래에서 채워진 버튼은 이것 하나다. 링크 복사·다시 하기 등은 테두리만 둔다. */}
    <button
      type="button"
      onClick={onShare}
      disabled={state === 'working'}
      data-state={state}
      className="motion-ticket mt-3 min-h-12 w-full rounded-xl border-2 border-primary bg-primary text-base font-bold text-primary-foreground transition hover:bg-primary/90 disabled:opacity-60"
    >
      <span className="flex-1 px-5 py-3" role={state === 'idle' ? undefined : 'status'}>
        {state === 'idle' && t.share}
        {state === 'working' && t.working}
        {state === 'done' && t.downloaded}
        {state === 'error' && t.failed}
      </span>
      <span className="motion-ticket-stub" aria-hidden="true">{state === 'done' ? '✅' : '📸'}</span>
    </button>
    {/* 2026-11-23: one related tools.oiyo.net calculator under the result (test pages only). */}
    <ResultToolLink locale={locale} />
    </>
  );
}
