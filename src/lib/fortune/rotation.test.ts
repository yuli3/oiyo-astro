import { describe, expect, it } from 'vitest';
import { guaranteedGap, pickCycled, seedHash } from './rotation';

describe('rotation engine', () => {
  it('guarantees zero duplicates inside each full cycle and deterministic stability', () => {
    const pool = ['a', 'b', 'c', 'd', 'e', 'f'];
    const seed = 'user1:gap:microAction';
    expect(pickCycled(pool, seed, 100)).toBe(pickCycled(pool, seed, 100));

    for (let cycle = 0; cycle < 50; cycle++) {
      const seen = new Set<string>();
      for (let pos = 0; pos < pool.length; pos++) {
        seen.add(pickCycled(pool, seed, cycle * pool.length + pos));
      }
      expect(seen.size).toBe(pool.length);
    }
  });

  it('maintains guaranteed repeat gap and uniform distribution across 1,000 days', () => {
    const pool = Array.from({ length: 10 }, (_, i) => `item-${i}`);
    const gap = guaranteedGap(pool.length);
    const seed = 'sim:1000days';
    const lastSeen = new Map<string, number>();
    const counts = new Map<string, number>();

    let minGap = Infinity;
    for (let t = 0; t < 1000; t++) {
      const picked = pickCycled(pool, seed, t);
      if (lastSeen.has(picked)) {
        minGap = Math.min(minGap, t - lastSeen.get(picked)!);
      }
      lastSeen.set(picked, t);
      counts.set(picked, (counts.get(picked) ?? 0) + 1);
    }

    expect(minGap).toBeGreaterThan(gap);
    expect(minGap).toBeGreaterThan(1);
    const vals = [...counts.values()];
    expect(Math.max(...vals) - Math.min(...vals)).toBeLessThanOrEqual(1);
  });

  it('supports negative t and produces distinct hashes for adjacent strings', () => {
    const pool = ['x', 'y', 'z', 'w'];
    expect(pool).toContain(pickCycled(pool, 'neg', -1));
    expect(seedHash('seed#12941')).not.toBe(seedHash('seed#12942'));
  });
});
