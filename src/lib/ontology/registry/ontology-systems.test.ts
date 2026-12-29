import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { laneOf, storedTestIdsOf } from './ontology-systems';

// Every testId a component hands to useRecordFinishedTest/recordTestResult.
function savedTestIds(): Set<string> {
  const ids = new Set<string>();
  const walk = (dir: string) => {
    for (const name of readdirSync(dir)) {
      const path = join(dir, name);
      if (statSync(path).isDirectory()) { walk(path); continue; }
      if (!/\.(tsx?|astro)$/.test(name) || /\.test\./.test(name)) continue;
      if (path.includes(join('ontology', 'registry'))) continue;
      const src = readFileSync(path, 'utf8');
      for (const m of src.matchAll(/testId:\s*['"]([a-z0-9-]+)['"]/g)) ids.add(m[1]);
    }
  };
  walk(join(process.cwd(), 'src'));
  return ids;
}

describe('ontology test cards', () => {
  const saved = savedTestIds();

  // 2026-12-15: five cards never turned "recorded" because the card id
  // differed from the id the test saves. Guard the whole lane.
  it.each(laneOf('test').map((s) => [s.id, s] as const))('%s matches an id a test actually saves', (_id, system) => {
    const ids = storedTestIdsOf(system);
    expect(ids.some((id) => saved.has(id))).toBe(true);
  });

  it('keeps the card id first and adds aliases after it', () => {
    expect(storedTestIdsOf({ testId: 'tci' })).toEqual(['tci', 'tci-personality']);
    expect(storedTestIdsOf({ testId: 'mbti' })).toEqual(['mbti']);
    expect(storedTestIdsOf({})).toEqual([]);
  });
});
