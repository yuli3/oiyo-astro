// 2026 오이요 결산(/ko/2026-wrapped/) — 순위 계산과 "내 기록 띠" 골라내기.
// 사양: company-brain projects/research/idea-refinery/ideas/2026-12-03-oiyo-year-wrapped.md §5 초안 v2.
// 판정 2027-01-12. 순위는 GA4 페이지뷰(사람 기준) 원자료를 빌드 때 /tests 허브 목록과 짝지어 정한다.
import type { StoredTestResult } from './user/test-results';

export interface WrappedPageviewRow {
  /** 로케일을 뗀 앞 두 단계 경로, 예: /mbti/test/ */
  path: string;
  views: number;
}

export interface WrappedDirectoryEntry {
  /** 로케일을 뗀 경로, 예: /mbti/test/ */
  path: string;
  title: string;
  desc: string;
  icon: string;
}

export interface WrappedRankItem extends WrappedDirectoryEntry {
  rank: number;
  views: number;
}

/** /ko/mbti/test/ → /mbti/test/ */
export function stripLocale(href: string): string {
  const parts = href.split(/[?#]/, 1)[0].split('/').filter(Boolean);
  return `/${parts.slice(1).join('/')}${parts.length > 1 ? '/' : ''}`;
}

/**
 * 페이지뷰 경로를 검사 목록의 가장 긴 접두 경로에 붙여 합친 뒤 상위 limit개를 낸다.
 * 검사 목록에 없는 경로(운세·도구·글)는 세지 않는다 — "검사" 순위라서다.
 */
export function rankTopTests(rows: WrappedPageviewRow[], directory: WrappedDirectoryEntry[], limit = 10): WrappedRankItem[] {
  const byLength = [...directory].sort((a, b) => b.path.length - a.path.length);
  const totals = new Map<string, number>();
  for (const row of rows) {
    const hit = byLength.find((d) => row.path === d.path || row.path.startsWith(d.path));
    if (!hit) continue;
    totals.set(hit.path, (totals.get(hit.path) ?? 0) + row.views);
  }
  const byPath = new Map(directory.map((d) => [d.path, d]));
  return [...totals.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, limit)
    .map(([path, views], i) => ({ ...(byPath.get(path) as WrappedDirectoryEntry), rank: i + 1, views }));
}

/** 허브 제목의 " — 부제"를 떼어 짧게 보여 준다. */
export function shortTitle(title: string): string {
  return title.split(' — ')[0].trim();
}

// 비판 단계 결정(2026-12-03): 운세·매일 보는 결과는 빈도 1위를 차지해 결산을 흐린다.
// 검사(psychometric·ontology)만 센다.
const COUNTED_KINDS = new Set(['psychometric', 'ontology']);

export interface WrappedMineItem {
  testId: string;
  title: string;
  resultLabel: string;
  sourcePath?: string;
}

export type ResultsBucket = '0' | '1to2' | '3plus';

/**
 * 이 기기에 남은 2026년 검사 결과 — 검사마다 가장 최근 결과 하나.
 * 제목과 결과 이름만 꺼낸다. inputs(생년월일·스트레스 사건 등)는 읽지 않는다.
 */
export function pickMine(results: StoredTestResult[], year = 2026): WrappedMineItem[] {
  const seen = new Set<string>();
  const out: WrappedMineItem[] = [];
  const sorted = results
    .filter((r) => COUNTED_KINDS.has(r.kind) && typeof r.createdAt === 'string' && r.createdAt.startsWith(`${year}-`))
    .filter((r) => r.testId && r.resultLabel && r.resultLabel !== 'done')
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  for (const r of sorted) {
    if (seen.has(r.testId)) continue;
    seen.add(r.testId);
    // 일부 검사는 제목 자리에 컴포넌트 이름(LoveLanguageTest)을 남긴다.
    const title = /^[A-Z][A-Za-z0-9]+$/.test(r.title) ? '' : r.title;
    out.push({ testId: r.testId, title, resultLabel: r.resultLabel, sourcePath: r.sourcePath });
  }
  return out;
}

export function resultsBucket(count: number): ResultsBucket {
  if (count >= 3) return '3plus';
  if (count >= 1) return '1to2';
  return '0';
}

/** 띠는 결과가 3개 이상일 때만 보인다(사양 v2). */
export const MINE_MIN = 3;
