import { useEffect, useState } from 'react';
import { shareResultImage, type ShareCardPayload } from '../../lib/share-result-image';
import { gaEvent, gaEventOnce } from '@/lib/analytics/ga-event';
import ResultToolLink from './ResultToolLink';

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

const LABELS: Record<Locale, { share: string; working: string; downloaded: string; failed: string }> = {
  ko: { share: '결과 이미지 저장·공유', working: '이미지 만드는 중…', downloaded: '이미지를 저장했어요!', failed: '이미지 생성에 실패했어요' },
  en: { share: 'Save & share result image', working: 'Creating image…', downloaded: 'Image saved!', failed: 'Could not create image' },
  ja: { share: '結果画像を保存・共有', working: '画像を作成中…', downloaded: '画像を保存しました!', failed: '画像の作成に失敗しました' },
  zh: { share: '保存·分享结果图片', working: '正在生成图片…', downloaded: '图片已保存!', failed: '图片生成失败' },
  fr: { share: 'Enregistrer et partager l’image', working: 'Création de l’image…', downloaded: 'Image enregistrée !', failed: 'Échec de la création' },
  es: { share: 'Guardar y compartir imagen', working: 'Creando imagen…', downloaded: '¡Imagen guardada!', failed: 'No se pudo crear la imagen' },
};

export default function ShareResultButton({ locale, heading, resultTitle, emoji, description, symbolSrc, visual, analyticsId, onShareClick }: Props) {
  const t = LABELS[(locale as Locale)] ?? LABELS.en;
  const [state, setState] = useState<'idle' | 'working' | 'done' | 'error'>('idle');

  // 2026-11-03: this button only renders once a result is on screen, in ~114
  // test components. Its mount is the page-level test_completed fallback for
  // the components that never fire their own (see ga-event.ts gaEventOnce).
  useEffect(() => {
    const timer = window.setTimeout(() => {
      // Path-derived on purpose: TestPlayBeacon's test_started fallback uses the
      // same id, so the two fallback events pair up in GA4.
      const testId = location.pathname.replace(/^\/(?:en|ko|ja|zh|fr|es)(?=\/|$)/, '').replace(/^\/+|\/+$/g, '');
      if (testId) gaEventOnce('test_completed', { test_id: testId, funnel_source: 'page' });
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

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
    {/* 2026-12-02: 공유 티켓 모양(절취선·반달 홈). 스타일은 global.css "Result motion". */}
    <button
      type="button"
      onClick={onShare}
      disabled={state === 'working'}
      data-state={state}
      className="motion-ticket mt-3 w-full rounded-xl border-2 border-lime-700 bg-lime-50 text-sm font-bold text-lime-800 transition hover:bg-lime-100 disabled:opacity-60"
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
