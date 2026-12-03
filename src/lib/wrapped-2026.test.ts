import { describe, expect, it } from 'vitest';
import type { StoredTestResult } from './user/test-results';
import { pickMine, rankTopTests, resultsBucket, shortTitle, stripLocale } from './wrapped-2026';

const dir = [
  { path: '/mbti/test/', title: 'MBTI', desc: '', icon: '🧠' },
  { path: '/mbti/', title: 'MBTI 유형', desc: '', icon: '' },
  { path: '/big5/test/', title: '빅파이브', desc: '', icon: '' },
  { path: '/joseon-faction-test/', title: '조선 붕당 — 부제', desc: '', icon: '' },
];

function r(partial: Partial<StoredTestResult>): StoredTestResult {
  return { kind: 'psychometric', testId: 't', title: '검사', resultLabel: 'A', createdAt: '2026-05-01T00:00:00Z', id: 'x', ...partial };
}

describe('wrapped-2026', () => {
  it('strips the locale prefix', () => {
    expect(stripLocale('/ko/mbti/test/')).toBe('/mbti/test/');
    expect(stripLocale('/ko/joseon-faction-test/')).toBe('/joseon-faction-test/');
  });

  it('ranks by summed views on the longest matching test path and skips non-tests', () => {
    const top = rankTopTests([
      { path: '/mbti/test/', views: 50 },
      { path: '/mbti/types/', views: 500 }, // /mbti/ 유형 글 → /mbti/ 항목
      { path: '/big5/test/', views: 40 },
      { path: '/joseon-faction-test/', views: 30 },
      { path: '/joseon-faction-test/result/', views: 30 },
      { path: '/fortune/daily/', views: 9999 },
    ], dir, 3);
    expect(top.map((t) => [t.path, t.views, t.rank])).toEqual([
      ['/mbti/', 500, 1],
      ['/joseon-faction-test/', 60, 2],
      ['/mbti/test/', 50, 3],
    ]);
  });

  it('shortens hub titles', () => {
    expect(shortTitle('조선 붕당 — 부제')).toBe('조선 붕당');
  });

  it('keeps only 2026 psychometric/ontology results, latest per test, never inputs', () => {
    const mine = pickMine([
      r({ testId: 'mbti', resultLabel: 'INFP', createdAt: '2026-03-01T00:00:00Z', inputs: { birthDate: '1990-01-01' } }),
      r({ testId: 'mbti', resultLabel: 'ENFP', createdAt: '2026-09-01T00:00:00Z' }),
      r({ testId: 'tojeong', kind: 'fortune', resultLabel: '대길' }),
      r({ testId: 'old', createdAt: '2025-12-31T00:00:00Z' }),
      r({ testId: 'done-only', resultLabel: 'done' }),
      r({ testId: 'love', kind: 'ontology', title: 'LoveLanguageTest', resultLabel: '인정하는 말' }),
    ]);
    expect(mine).toEqual([
      { testId: 'mbti', title: '검사', resultLabel: 'ENFP', sourcePath: undefined },
      { testId: 'love', title: '', resultLabel: '인정하는 말', sourcePath: undefined },
    ]);
    expect(JSON.stringify(mine)).not.toContain('1990');
  });

  it('buckets result counts for the wrapped_view event', () => {
    expect([0, 1, 2, 3, 9].map(resultsBucket)).toEqual(['0', '1to2', '1to2', '3plus', '3plus']);
  });
});
