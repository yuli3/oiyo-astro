import { describe, expect, it } from 'vitest';
import { ZODIAC } from '../components/tools/ZodiacPersonality';
import { CHINESE_ZODIAC_FUN, FUN_TYPE_UI, ZODIAC_FUN, buildTypeRoastPrompt, funSystemName, pickFunCard } from './fun-type-cards';

const HANGUL = /[가-힣]/;
const ANIMALS = ['rat', 'ox', 'tiger', 'rabbit', 'dragon', 'snake', 'horse', 'goat', 'monkey', 'rooster', 'dog', 'pig'];
const BANNED = /사망|이혼|암\b|질병|death|divorce|cancer|illness/i;

describe('fun-type-cards', () => {
  it('covers every western sign and every animal', () => {
    expect(Object.keys(ZODIAC_FUN).sort()).toEqual(Object.keys(ZODIAC).sort());
    expect(Object.keys(CHINESE_ZODIAC_FUN).sort()).toEqual([...ANIMALS].sort());
  });

  it('keeps Korean out of English cards and has three traits each', () => {
    for (const set of [ZODIAC_FUN, CHINESE_ZODIAC_FUN]) {
      for (const [key, pair] of Object.entries(set)) {
        expect(pair.ko.traits, key).toHaveLength(3);
        expect(pair.en.traits, key).toHaveLength(3);
        const en = [...pair.en.traits, pair.en.roast, pair.en.tip].join(' ');
        expect(HANGUL.test(en), key).toBe(false);
        expect(BANNED.test(en + [...pair.ko.traits, pair.ko.roast, pair.ko.tip].join(' ')), key).toBe(false);
      }
    }
  });

  it('shows the English card on non-Korean locales', () => {
    expect(pickFunCard(ZODIAC_FUN, 'aries', 'ko')).toBe(ZODIAC_FUN.aries.ko);
    for (const loc of ['en', 'ja', 'zh', 'fr', 'es'] as const) {
      expect(pickFunCard(ZODIAC_FUN, 'aries', loc)).toBe(ZODIAC_FUN.aries.en);
      const ui = Object.values(FUN_TYPE_UI[loc]).join(' ');
      expect(HANGUL.test(ui), loc).toBe(false);
    }
    expect(pickFunCard(ZODIAC_FUN, 'nope', 'en')).toBeNull();
  });

  it('builds prompts with the result, rules and language', () => {
    const ko = buildTypeRoastPrompt({ locale: 'ko', systemName: funSystemName('zodiac', 'ko'), resultName: '양자리', facts: ['원소: 불'], pageUrl: 'https://oiyo.net/ko/zodiac/personality/' });
    expect(ko).toContain('서양 별자리: 양자리');
    expect(ko).toContain('- 원소: 불');
    expect(ko).toContain('바넘');
    const ja = buildTypeRoastPrompt({ locale: 'ja', systemName: funSystemName('chineseZodiac', 'ja'), resultName: '子', facts: [], pageUrl: 'https://oiyo.net/ja/chinese-zodiac/' });
    expect(ja).toContain('Chinese zodiac: 子');
    expect(ja).toContain('Answer in 日本語');
    expect(HANGUL.test(ja)).toBe(false);
  });
});

describe('fun-type-cards: MBTI·마야·켈트', () => {
  it('covers 16 types, 20 seals and 13 trees with clean English', async () => {
    const { MBTI_FUN, MAYAN_SEAL_FUN, CELTIC_TREE_FUN } = await import('./fun-type-cards');
    const { CELTIC_TREES } = await import('./ontology/celtic/types');
    expect(Object.keys(MBTI_FUN)).toHaveLength(16);
    expect(Object.keys(MAYAN_SEAL_FUN).sort()).toEqual(Array.from({ length: 20 }, (_, i) => String(i + 1)).sort());
    expect(Object.keys(CELTIC_TREE_FUN).sort()).toEqual(CELTIC_TREES.map((t) => t.id).filter((id) => id !== 'nameless').sort());
    for (const set of [MBTI_FUN, MAYAN_SEAL_FUN, CELTIC_TREE_FUN]) {
      for (const [key, pair] of Object.entries(set)) {
        const en = [...pair.en.traits, pair.en.roast, pair.en.tip].join(' ');
        expect(HANGUL.test(en), key).toBe(false);
        expect(pair.ko.traits).toHaveLength(3);
        expect(BANNED.test(en + pair.ko.traits.join(' ') + pair.ko.roast + pair.ko.tip), key).toBe(false);
      }
    }
  });
});
