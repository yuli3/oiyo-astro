import type { Locale } from '../../i18n';
import type { ElementKey } from '../../data/foundation-cards/types';
import type { WeaveTheme } from './assessment-weave';

export type BridgeRelation = 'aligned' | 'complementary' | 'contrasting';

export interface SymbolicBridgeResult {
  theme: WeaveTheme;
  element: ElementKey;
  relation: BridgeRelation;
  note: string;
}

/**
 * 4테마(성격·흥미·가치 관찰) × 5오행(전통 상징) 병렬 비교 매트릭스.
 *
 * 왜 점수를 합치지 않나 (2026-12-28 계획서 원칙):
 * 심리 검사 좌표와 전통 오행 상징은 근거 층위가 다르다.
 * 합산하면 미신이 과학처럼, 과학이 점술처럼 읽히므로 나란히 놓아
 * "겹치는 결 / 보완하는 결 / 다르게 읽히는 결"만 관찰 문장으로 제시한다.
 */
const BRIDGE_MATRIX: Record<WeaveTheme, Record<ElementKey, BridgeRelation>> = {
  drive: {
    wood: 'aligned',
    fire: 'aligned',
    earth: 'contrasting',
    metal: 'complementary',
    water: 'contrasting',
  },
  connection: {
    wood: 'complementary',
    fire: 'aligned',
    earth: 'aligned',
    metal: 'contrasting',
    water: 'complementary',
  },
  curiosity: {
    wood: 'aligned',
    fire: 'complementary',
    earth: 'contrasting',
    metal: 'contrasting',
    water: 'aligned',
  },
  structure: {
    wood: 'contrasting',
    fire: 'contrasting',
    earth: 'aligned',
    metal: 'aligned',
    water: 'complementary',
  },
};

const RELATION_TEMPLATES: Record<BridgeRelation, Record<Locale, string>> = {
  aligned: {
    ko: '검사에서 드러난 결({theme})과 전통 오행 상징({element})이 비슷한 방향을 가리켜요. 강점으로 쓰기 좋은 리듬이에요.',
    en: 'Your assessment pattern ({theme}) and traditional element symbol ({element}) point in a similar direction—a natural rhythm to lean into.',
    ja: '検査で見えた傾向({theme})と伝統の五行象徴({element})が近い方向を向いています。活かしやすいリズムです。',
    zh: '测评观察到的倾向({theme})与传统五行象征({element})指向相近，是很顺手的发挥节奏。',
    es: 'Tu patrón del test ({theme}) y el símbolo elemental ({element}) apuntan en una dirección parecida.',
    fr: 'Votre profil ({theme}) et le symbole élémentaire ({element}) vont dans une direction proche.',
  },
  complementary: {
    ko: '검사 관찰({theme})과 전통 상징({element})이 서로 빈칸을 채워 주는 보완 관계예요. 두 리듬을 번갈아 쓰면 균형이 살아나요.',
    en: 'Your assessment pattern ({theme}) and traditional element ({element}) complement each other. Alternating both rhythms brings balance.',
    ja: '検査の傾向({theme})と伝統の象徴({element})が互いを補い合う関係です。両方を行き来すると整います。',
    zh: '测评倾向({theme})与传统象征({element})彼此互补，交替运用更容易找到平衡。',
    es: 'Tu patrón ({theme}) y el elemento tradicional ({element}) se complementan y equilibran entre sí.',
    fr: 'Votre profil ({theme}) et l’élément traditionnel ({element}) se complètent pour créer l’équilibre.',
  },
  contrasting: {
    ko: '검사 관찰({theme})과 전통 상징({element})이 서로 다른 결을 보여 줘요. 점수를 합치기보다 상황에 맞는 두 가지 도구로 나눠 써 보세요.',
    en: 'Your assessment pattern ({theme}) and traditional element ({element}) contrast. Treat them as two separate tools rather than blending them into one score.',
    ja: '検査の傾向({theme})と伝統の象徴({element})は異なるリズムを示しています。混ぜずに場面ごとの道具として使い分けてみてください。',
    zh: '测评倾向({theme})与传统象征({element})呈现不同节奏。不必混为一个分数，按场景分开参考就好。',
    es: 'Tu patrón ({theme}) y el elemento ({element}) contrastan; úsalos como dos lentes separados según la situación.',
    fr: 'Votre profil ({theme}) et l’élément ({element}) contrastent ; gardez-les comme deux repères distincts.',
  },
};

const THEME_LABELS: Record<WeaveTheme, Record<Locale, string>> = {
  drive: { ko: '추진력', en: 'Drive', ja: '推進力', zh: '推进力', es: 'Impulso', fr: 'Élan' },
  connection: { ko: '관계·교감', en: 'Connection', ja: 'つながり', zh: '连接感', es: 'Conexión', fr: 'Lien' },
  curiosity: { ko: '탐구·호기심', en: 'Curiosity', ja: '探究心', zh: '好奇探索', es: 'Curiosidad', fr: 'Curiosité' },
  structure: { ko: '구조·안정', en: 'Structure', ja: '構造・安定', zh: '秩序与稳定', es: 'Estructura', fr: 'Structure' },
};

const ELEMENT_LABELS: Record<ElementKey, Record<Locale, string>> = {
  wood: { ko: '목(木)', en: 'Wood', ja: '木', zh: '木', es: 'Madera', fr: 'Bois' },
  fire: { ko: '화(火)', en: 'Fire', ja: '火', zh: '火', es: 'Fuego', fr: 'Feu' },
  earth: { ko: '토(土)', en: 'Earth', ja: '土', zh: '土', es: 'Tierra', fr: 'Terre' },
  metal: { ko: '금(金)', en: 'Metal', ja: '金', zh: '金', es: 'Metal', fr: 'Métal' },
  water: { ko: '수(水)', en: 'Water', ja: '水', zh: '水', es: 'Agua', fr: 'Eau' },
};

export function compareThemeWithElement(
  theme: WeaveTheme,
  element: ElementKey,
  locale: Locale,
): SymbolicBridgeResult {
  const relation = BRIDGE_MATRIX[theme][element];
  const note = RELATION_TEMPLATES[relation][locale]
    .replace('{theme}', THEME_LABELS[theme][locale])
    .replace('{element}', ELEMENT_LABELS[element][locale]);
  return { theme, element, relation, note };
}
