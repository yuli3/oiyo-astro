import type { Locale } from '../../i18n';
import { pickCycled } from '../../lib/fortune/rotation';
import { ELEMENT_FOUNDATION_CARDS } from './elements';
import { DAYMASTER_FOUNDATION_CARDS } from './daymaster';
import { ZODIAC_FOUNDATION_CARDS } from './zodiac';
import type { DayMasterKey, ElementKey, FoundationCardLocale, ZodiacKey } from './types';

export { ELEMENT_FOUNDATION_CARDS, DAYMASTER_FOUNDATION_CARDS, ZODIAC_FOUNDATION_CARDS };
export type { DayMasterKey, ElementKey, FoundationCardLocale, ZodiacKey };

export function getElementFoundationCard(key: ElementKey, locale: Locale): FoundationCardLocale {
  return ELEMENT_FOUNDATION_CARDS[key][locale];
}

export function getDayMasterFoundationCard(key: DayMasterKey, locale: Locale): FoundationCardLocale {
  return DAYMASTER_FOUNDATION_CARDS[key][locale];
}

export function getZodiacFoundationCard(key: ZodiacKey, locale: Locale): FoundationCardLocale {
  return ZODIAC_FOUNDATION_CARDS[key][locale];
}

/**
 * 결정론적 순열 추첨으로 오늘의 microAction 1개를 고른다.
 * 풀 크기가 6 이상이므로 최소 6주기 동안 중복이 발생하지 않는다.
 */
export function pickFoundationMicroAction(
  card: FoundationCardLocale,
  seed: string,
  step: number,
): string {
  return pickCycled(card.microActions, seed, step);
}
