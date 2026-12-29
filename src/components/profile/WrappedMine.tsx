import { useEffect, useState } from 'react';

import { gaEvent } from '@/lib/analytics/ga-event';
import { shareResultImage } from '@/lib/share-result-image';
import { listStoredTestResults } from '@/lib/user/test-results';
import { MINE_MIN, pickMine, resultsBucket, type WrappedMineItem } from '@/lib/wrapped-2026';
import { laneOf, storedTestIdsOf } from '@/lib/ontology/registry/ontology-systems';
import { countFilledTestSlots } from '@/components/shared/MapSavedStrip';

// 2026 오이요 결산의 "내 기록 띠". 이 기기에 2026년 검사 결과가 3개 이상일 때만 보인다.
// 서버로 보내는 것은 결과 개수 구간(0 / 1to2 / 3plus)뿐이고, 결과 내용은 기기 밖으로 나가지 않는다.
// 공유 이미지는 검사 제목·결과 이름만 담는다(inputs는 읽지 않는다). 2026-12-03 정제소 결정.
//
// 판정(2027-01-12)은 GA4 맞춤 측정기준 등록 없이 읽을 수 있게 구간을 이벤트 이름에도 넣는다.
// test_id는 이미 등록된 맞춤 측정기준이다.
const SHARE_ID = 'wrapped-2026';

export default function WrappedMine() {
  const [mine, setMine] = useState<WrappedMineItem[] | null>(null);
  const [state, setState] = useState<'idle' | 'working' | 'done' | 'error'>('idle');
  const [slots, setSlots] = useState<{ filled: number; total: number; next: { href: string; name: string }[] }>({ filled: 0, total: 0, next: [] });

  useEffect(() => {
    const stored = listStoredTestResults();
    const items = pickMine(stored);
    setMine(items);
    // 2026-12-15 (고찰 R5): 나의 지도 검사 칸으로 읽는다 — 몇 칸 채웠는지, 비어 있는 칸 셋.
    const ids = new Set(stored.filter((r) => r.resultLabel).map((r) => r.testId));
    const { filled, total } = countFilledTestSlots(ids);
    const next = laneOf('test')
      .filter((sys) => sys.href && !storedTestIdsOf(sys).some((id) => ids.has(id)))
      .slice(0, 3)
      .map((sys) => ({ href: sys.href!('ko'), name: sys.name.ko }));
    setSlots({ filled, total, next });
    const bucket = resultsBucket(items.length);
    gaEvent('wrapped_view', { test_id: SHARE_ID, results_bucket: bucket });
    gaEvent(`wrapped_view_${bucket}`, { test_id: SHARE_ID });
  }, []);

  if (!mine) return null;
  if (mine.length < MINE_MIN) {
    // 결과가 모자라면 숨기지 않고, 카드를 만드는 길을 보여 준다.
    const need = MINE_MIN - mine.length;
    return (
      <section aria-labelledby="wrapped-mine" className="mt-10 rounded-2xl border border-border bg-card p-5">
        <p className="text-xs font-black tracking-widest text-primary">나의 2026 지도 카드</p>
        <h2 id="wrapped-mine" className="mt-2 text-xl font-black text-foreground">검사 {need}개만 더 하면 올해 내 카드가 생겨요</h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          끝낸 검사 결과가 나의 지도에 쌓여요. 지금 검사 칸 {slots.total}개 중 {slots.filled}개를 채웠어요.
        </p>
        {slots.next.length > 0 && (
          <ul className="mt-4 grid gap-2 sm:grid-cols-3">
            {slots.next.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={() => gaEvent('wrapped_next_test_click', { test_id: SHARE_ID })} className="flex min-h-11 items-center justify-between rounded-xl border border-border bg-background px-4 py-3 text-sm font-bold text-foreground hover:border-primary">
                  {item.name}<span aria-hidden="true">→</span>
                </a>
              </li>
            ))}
          </ul>
        )}
        <a href="/ko/ontology/" className="mt-4 inline-flex min-h-11 items-center text-sm font-bold text-primary underline underline-offset-4">나의 지도 보기 →</a>
      </section>
    );
  }

  const shown = mine.slice(0, 6);
  const onShare = async () => {
    if (state === 'working') return;
    gaEvent('share_click', { test_id: SHARE_ID, share_surface: 'image' });
    setState('working');
    try {
      const outcome = await shareResultImage({
        heading: '나의 2026 오이요',
        resultTitle: `올해 검사 ${mine.length}가지 · 지도 ${slots.filled}/${slots.total}칸`,
        emoji: '🗓️',
        description: shown.map((i) => (i.title ? `${i.title}: ${i.resultLabel}` : i.resultLabel)).join(' · '),
        url: 'oiyo.net/ko/2026-wrapped',
      });
      gaEvent('share_completed', { test_id: SHARE_ID, share_surface: 'image', share_outcome: outcome });
      setState('done');
    } catch {
      setState('error');
    }
    window.setTimeout(() => setState('idle'), 2500);
  };

  const label = { idle: '내 기록 카드 이미지로 저장', working: '이미지 만드는 중…', done: '이미지를 저장했어요!', error: '이미지를 만들지 못했어요' }[state];

  return (
    <section aria-labelledby="wrapped-mine" className="mt-10 rounded-2xl border border-primary/40 bg-primary/5 p-5">
      <p className="text-xs font-black tracking-widest text-primary">이 기기에 남은 기록</p>
      <h2 id="wrapped-mine" className="mt-2 text-xl font-black text-foreground">이 기기에 남은 나의 2026</h2>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">
        이 브라우저에서 올해 끝낸 검사 {mine.length}가지예요. 검사마다 가장 최근 결과 하나만 보여 줘요.
        {' '}나의 지도 검사 칸은 {slots.total}개 중 {slots.filled}개를 채웠어요. <a href="/ko/ontology/" className="font-bold text-primary underline underline-offset-4">지도 보기</a>
      </p>
      <ul className="mt-4 space-y-2">
        {shown.map((item) => (
          <li key={item.testId} className="flex items-center justify-between gap-3 rounded-xl border border-border bg-card px-4 py-3">
            <div className="min-w-0">
              {item.title && <p className="truncate text-xs text-muted-foreground">{item.title}</p>}
              <p className="text-base font-bold text-foreground">{item.resultLabel}</p>
            </div>
            {item.sourcePath && (
              <a href={item.sourcePath} className="shrink-0 text-sm font-semibold text-primary underline underline-offset-4">다시 보기</a>
            )}
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={onShare}
        disabled={state === 'working'}
        className="mt-4 flex min-h-12 w-full items-center justify-center rounded-xl bg-primary px-4 text-base font-bold text-primary-foreground disabled:opacity-70"
      >
        {label}
      </button>
      <p className="mt-3 text-xs leading-5 text-muted-foreground">
        이 띠는 이 브라우저에 저장된 결과만 읽어요. 다른 기기·시크릿 창에서 한 검사는 보이지 않고, 서버로 보내지 않아요.
      </p>
    </section>
  );
}
