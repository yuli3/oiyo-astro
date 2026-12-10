import { describe, expect, it } from 'vitest';
import { MISSING_ELEMENT_CARDS, FUN_COPY, buildSajuRoastPrompt, pickFunElements } from './saju-element-fun';

const LOCALES = ['ko', 'en', 'ja', 'zh', 'fr', 'es'] as const;
const ELS = ['Wood', 'Fire', 'Earth', 'Metal', 'Water'] as const;
const labels = { Wood: '목', Fire: '화', Earth: '토', Metal: '금', Water: '수' };
const counts = { Wood: 0, Fire: 2, Earth: 2, Metal: 3, Water: 1 };

describe('사주 재미 카드', () => {
  it('모든 로케일·오행에 카드와 고지문이 있다', () => {
    for (const l of LOCALES) {
      expect(FUN_COPY[l].disclaimer.length).toBeGreaterThan(10);
      for (const e of ELS) {
        const c = MISSING_ELEMENT_CARDS[l][e];
        expect(c.traits).toHaveLength(3);
        expect(c.roast && c.tip && c.means).toBeTruthy();
      }
    }
  });

  it('외국어 카드에 한글이 새지 않는다', () => {
    for (const l of LOCALES.filter((x) => x !== 'ko')) {
      expect(JSON.stringify(MISSING_ELEMENT_CARDS[l]) + JSON.stringify(FUN_COPY[l])).not.toMatch(/[가-힣]/);
    }
  });

  it('진단·예언 단어를 쓰지 않는다', () => {
    expect(JSON.stringify(MISSING_ELEMENT_CARDS)).not.toMatch(/질병|사망|이혼|암|disease|death|divorce/);
  });

  it('비어 있는 오행이 없으면 가장 적은 오행 하나를 고른다', () => {
    expect(pickFunElements(['Wood', 'Metal'], ['Wood'])).toEqual({ elements: ['Wood', 'Metal'], scarceOnly: false });
    expect(pickFunElements([], ['Water', 'Fire'])).toEqual({ elements: ['Water'], scarceOnly: true });
  });
});

describe('AI 매운맛 프롬프트', () => {
  const pillars = [
    { label: '연주', ganzhi: '庚午' }, { label: '월주', ganzhi: '辛巳' }, { label: '일주', ganzhi: '庚辰' },
  ];
  it('계산된 원국을 넣고 AI에게 계산을 시키지 않는다', () => {
    const p = buildSajuRoastPrompt({ locale: 'ko', pillars, hourKnown: false, elementCounts: counts, elementLabels: labels, pageUrl: 'https://oiyo.net/ko/saju/calculator/' });
    expect(p).toContain('월주: 辛巳');
    expect(p).toContain('시주: 미상');
    expect(p).toContain('계산은 하지 마');
    expect(p).toContain('목 0 · 화 2 · 토 2 · 금 3 · 수 1');
    expect(p).toContain('오락용');
  });
  it('외국어는 영어 원문 + 답변 언어 지정', () => {
    const p = buildSajuRoastPrompt({ locale: 'ja', pillars, hourKnown: true, elementCounts: counts, elementLabels: labels, pageUrl: 'x' });
    expect(p).toContain('Do not calculate anything');
    expect(p).toContain('Answer in 日本語');
  });
});
