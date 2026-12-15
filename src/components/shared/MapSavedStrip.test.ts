import { describe, expect, it } from 'vitest';
import { countFilledTestSlots } from './MapSavedStrip';

describe('MapSavedStrip slot count', () => {
  it('counts aliased ids once per slot and knows which tests are slots', () => {
    const r = countFilledTestSlots(new Set(['mbti', 'tci-personality', 'tci', 'depression-screening']));
    expect(r.total).toBe(20);
    expect(r.filled).toBe(2);
    expect(r.isSlot('political-compass')).toBe(true);
    expect(r.isSlot('depression-screening')).toBe(false);
  });
});
