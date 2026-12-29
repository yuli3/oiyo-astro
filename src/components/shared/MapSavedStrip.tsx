import { useEffect, useState } from 'react';
import { laneOf, storedTestIdsOf } from '@/lib/ontology/registry/ontology-systems';
import {
  OIYO_TEST_RESULTS_UPDATED_EVENT,
  getResultRecordedThisPage,
  listStoredTestResults,
} from '@/lib/user/test-results';
import { SCREENING_TEST_IDS } from '@/lib/particles/policy';
import { gaEvent } from '@/lib/analytics/ga-event';

/**
 * 2026-12-15 (고찰 R1): 검사 결과 바로 아래 「나의 지도에 한 칸 채워졌어요」 띠.
 * 131개 검사 중 9개만 결과에서 지도로 링크했고, 5초 토스트는 금방 사라졌다.
 * 이 페이지에서 방금 기록한 결과가 있을 때만 보인다 — 친구가 보낸 결과 링크를
 * 연 사람에게 「내 지도에 들어갔다」고 말하지 않는다. 증상 선별 검사는 띄우지 않는다.
 */
const TEXT: Record<string, { saved: (label: string) => string; savedPlain: string; slots: (n: number, total: number) => string; open: string }> = {
  ko: { saved: (l) => `나의 지도에 들어갔어요: ${l}`, savedPlain: '나의 지도에 이 결과가 들어갔어요', slots: (n, t) => `검사 칸 ${t}개 중 ${n}개 채움`, open: '지도 보기' },
  en: { saved: (l) => `Added to My Map: ${l}`, savedPlain: 'This result was added to My Map', slots: (n, t) => `${n} of ${t} test slots filled`, open: 'Open map' },
  ja: { saved: (l) => `私の地図に追加しました：${l}`, savedPlain: 'この結果を私の地図に追加しました', slots: (n, t) => `検査枠 ${t}個中 ${n}個`, open: '地図を見る' },
  zh: { saved: (l) => `已加入我的地图：${l}`, savedPlain: '此结果已加入我的地图', slots: (n, t) => `测验格 ${t} 个中已填 ${n} 个`, open: '查看地图' },
  fr: { saved: (l) => `Ajouté à Ma carte : ${l}`, savedPlain: 'Ce résultat a été ajouté à Ma carte', slots: (n, t) => `${n} cases de test sur ${t}`, open: 'Voir la carte' },
  es: { saved: (l) => `Añadido a Mi mapa: ${l}`, savedPlain: 'Este resultado se añadió a Mi mapa', slots: (n, t) => `${n} de ${t} casillas de test`, open: 'Ver mapa' },
};

const ROUTE_LOCALES = new Set(['ko', 'en', 'ja', 'zh', 'fr', 'es']);

export function countFilledTestSlots(storedIds: ReadonlySet<string>): { filled: number; total: number; isSlot: (testId: string) => boolean } {
  const slots = laneOf('test').map((system) => storedTestIdsOf(system));
  return {
    filled: slots.filter((ids) => ids.some((id) => storedIds.has(id))).length,
    total: slots.length,
    isSlot: (testId) => slots.some((ids) => ids.includes(testId)),
  };
}

export default function MapSavedStrip({ locale }: { locale: string }) {
  const [view, setView] = useState<{ label: string; testId: string; filled: number; total: number; slot: boolean } | null>(null);

  useEffect(() => {
    const refresh = () => {
      const entry = getResultRecordedThisPage();
      if (!entry || SCREENING_TEST_IDS.has(entry.testId)) { setView(null); return; }
      const { filled, total, isSlot } = countFilledTestSlots(new Set(listStoredTestResults().map((r) => r.testId)));
      const label = entry.resultLabel && entry.resultLabel !== 'done' ? entry.resultLabel : '';
      setView({ label, testId: entry.testId, filled, total, slot: isSlot(entry.testId) });
    };
    // The test component records in its own effect, which runs after ours.
    const timer = window.setTimeout(refresh, 0);
    window.addEventListener(OIYO_TEST_RESULTS_UPDATED_EVENT, refresh);
    return () => { window.clearTimeout(timer); window.removeEventListener(OIYO_TEST_RESULTS_UPDATED_EVENT, refresh); };
  }, []);

  if (!view) return null;
  const t = TEXT[locale] ?? TEXT.en;
  const routeLocale = ROUTE_LOCALES.has(locale) ? locale : locale === 'cn' ? 'zh' : 'en';
  return (
    <div role="status" className="mt-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-xl border border-border bg-card px-4 py-3 text-left text-sm text-card-foreground">
      <span className="min-w-0">
        <span aria-hidden="true">🧭 </span>
        <span className="font-bold">{view.label ? t.saved(view.label) : t.savedPlain}</span>
        {view.slot && <span className="block text-xs text-muted-foreground">{t.slots(view.filled, view.total)}</span>}
      </span>
      <a
        href={`/${routeLocale}/ontology/`}
        onClick={() => gaEvent('result_map_click', { test_id: view.testId, locale: routeLocale })}
        className="inline-flex min-h-11 shrink-0 items-center font-bold text-primary underline underline-offset-2"
      >
        {t.open} →
      </a>
    </div>
  );
}
