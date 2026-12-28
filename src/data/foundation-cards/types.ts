import type { Locale } from '../../i18n';

export type ElementKey = 'wood' | 'fire' | 'earth' | 'metal' | 'water';
export type ZodiacKey =
  | 'aries'
  | 'taurus'
  | 'gemini'
  | 'cancer'
  | 'leo'
  | 'virgo'
  | 'libra'
  | 'scorpio'
  | 'sagittarius'
  | 'capricorn'
  | 'aquarius'
  | 'pisces';
export type DayMasterKey =
  | 'GAP'
  | 'EUL'
  | 'BYEONG'
  | 'JEONG'
  | 'MU'
  | 'GI'
  | 'GYEONG'
  | 'SIN'
  | 'IM'
  | 'GYE';

/**
 * 4단 해석 카드 단일 로케일 스키마 (2026-12-28 배치 3).
 *
 * 기존 JSON(saju-daymaster.json, elements.json)을 건드리지 않고,
 * 한 줄 비유 · 일상 3장면 · 균형/그림자 · microActions(>=6) · 전통/현대 분리를
 * 더해 해석 깊이와 재방문 이유(must_visit_value)를 높인다.
 */
export interface FoundationCardLocale {
  /** 한 줄 직관 비유 (첫 3초 훅) */
  hook: string;
  /** 일상 발현 장면 3종 */
  contexts: {
    work: string;
    relationship: string;
    rest: string;
  };
  /** 장점과 그림자의 균형 */
  balance: {
    signal: string;
    shadow: string;
    reset: string;
  };
  /** 비단정 행동 제안 풀 (순열 추첨용 최소 6개) */
  microActions: readonly string[];
  /** 전통 상징 해석과 현대 성향 관점의 명시적 분리 */
  epistemic: {
    traditional: string;
    modern: string;
  };
}

export type LocalizedFoundationCard = Record<Locale, FoundationCardLocale>;
