// SSR-friendly catalog of ontology systems, grouped by the 3+4 IA lanes.
// This is the declarative "그릇" backbone: the dashboard maps over it instead of
// hand-wiring cards. Heavy per-system engines/narratives stay in OntologyClient
// (deep dive); this catalog drives the crawlable lane grid + input gating.
//
// 2026-08-26 (세운 지시): each system's own subpage explains it natively now —
// dropped the wiki-definition explanation bridge (wikiSlug) entirely rather
// than sending visitors to wiki.oiyo.net from here.
import type { Locale } from '../../../i18n';

export type Lane = 'innate' | 'test' | 'chosen';
export type Requires = 'birthDate' | 'birthTime' | 'name' | 'bloodType' | 'testResult' | 'none';

export interface OntologySystem {
  id: string;
  lane: Lane;
  emoji: string;
  /** localStorage signal the client uses to mark this recorded. */
  requires: Requires;
  /** test-results kind or testId to detect completion (lane 'test'). */
  testId?: string;
  /**
   * Ontology tool/route to open (locale-prefixed at render). Omit it when no
   * such route exists yet: four cards used to point at /ontology itself, so
   * clicking them reloaded the page the user was already on. A card with
   * nowhere to go now renders as an unclickable "planned" row instead, and is
   * left out of the completion denominator.
   */
  href?: (l: Locale) => string;
  name: Record<Locale, string>;
}

const L = (ko: string, en: string, ja: string, zh: string, fr: string, es: string): Record<Locale, string> =>
  ({ ko, en, ja, zh, fr, es });

// ── Lane 1: 타고난 것 (input-derived from birthdate/name/bloodtype) ──
const INNATE: OntologySystem[] = [
  { id: 'saju', lane: 'innate', emoji: '🔮', requires: 'birthDate', href: (l) => `/${l}/saju/calculator`, name: L('사주팔자', 'Saju (Four Pillars)', '四柱推命', '四柱八字', 'Saju (Quatre Piliers)', 'Saju (Cuatro Pilares)') },
  { id: 'ohaeng', lane: 'innate', emoji: '🌳', requires: 'birthDate', href: (l) => `/${l}/saju/calculator`, name: L('오행·십성', 'Five Elements', '五行・十神', '五行十神', 'Cinq Éléments', 'Cinco Elementos') },
  { id: 'astrology', lane: 'innate', emoji: '♈', requires: 'birthDate', href: (l) => `/${l}/zodiac/personality`, name: L('서양 점성술', 'Western Astrology', '西洋占星術', '西方占星', 'Astrologie occidentale', 'Astrología occidental') },
  { id: 'natal', lane: 'innate', emoji: '🌌', requires: 'birthTime', href: (l) => `/${l}/natal/chart`, name: L('출생 차트', 'Natal Chart', '出生図', '出生星盘', 'Thème natal', 'Carta natal') },
  { id: 'chinese-zodiac', lane: 'innate', emoji: '🐉', requires: 'birthDate', href: (l) => `/${l}/chinese-zodiac/`, name: L('띠(십이지)', 'Chinese Zodiac', '干支・十二支', '生肖', 'Zodiaque chinois', 'Zodíaco chino') },
  { id: 'ziwei', lane: 'innate', emoji: '⭐', requires: 'birthTime', href: (l) => `/${l}/ziwei/reading`, name: L('자미두수', 'Zi Wei Dou Shu', '紫微斗数', '紫微斗数', 'Zi Wei Dou Shu', 'Zi Wei Dou Shu') },
  { id: 'jyotish', lane: 'innate', emoji: '🕉️', requires: 'birthDate', href: (l) => `/${l}/jyotish/reading`, name: L('인도 점성', 'Vedic Astrology', 'インド占星術', '印度占星', 'Astrologie védique', 'Astrología védica') },
  { id: 'numerology', lane: 'innate', emoji: '🔢', requires: 'birthDate', href: (l) => `/${l}/numerology/calculator`, name: L('수비학', 'Numerology', '数秘術', '数字命理', 'Numérologie', 'Numerología') },
  { id: 'mayan', lane: 'innate', emoji: '🗿', requires: 'birthDate', href: (l) => `/${l}/mayan/reading`, name: L('마야 달력', 'Mayan (Tzolkin)', 'マヤ暦', '玛雅历', 'Maya (Tzolkin)', 'Maya (Tzolkin)') },
  { id: 'celtic', lane: 'innate', emoji: '🌲', requires: 'birthDate', href: (l) => `/${l}/celtic/reading`, name: L('켈트 나무점', 'Celtic Tree', 'ケルト樹木', '凯尔特树历', 'Arbre celtique', 'Árbol celta') },
  { id: 'biorhythm', lane: 'innate', emoji: '📈', requires: 'birthDate', href: (l) => `/${l}/today/`, name: L('바이오리듬', 'Biorhythm', 'バイオリズム', '生物节律', 'Biorythme', 'Biorritmo') },
  { id: 'onomancy', lane: 'innate', emoji: '✍️', requires: 'name', href: (l) => `/${l}/onomancy/`, name: L('성명학(이름)', 'Name (Onomancy)', '姓名判断', '姓名学', 'Onomancie (nom)', 'Onomancia (nombre)') },
  { id: 'blood-type', lane: 'innate', emoji: '🩸', requires: 'bloodType', href: (l) => `/${l}/blood-type/`, name: L('혈액형', 'Blood Type', '血液型', '血型', 'Groupe sanguin', 'Grupo sanguíneo') },
  { id: 'palmistry', lane: 'innate', emoji: '🖐️', requires: 'none', href: (l) => `/${l}/palmistry/explore`, name: L('손금·관상', 'Palmistry', '手相', '手相', 'Chiromancie', 'Quiromancia') },
  { id: 'tarot', lane: 'innate', emoji: '🃏', requires: 'none', href: (l) => `/${l}/tarot/reading`, name: L('타로', 'Tarot', 'タロット', '塔罗', 'Tarot', 'Tarot') },
];

// ── Lane 2: 테스트로 드러난 것 (require a questionnaire) ──
const TEST: OntologySystem[] = [
  { id: 'mbti', lane: 'test', emoji: '🧠', requires: 'testResult', testId: 'mbti', href: (l) => `/${l}/mbti/test`, name: L('MBTI', 'MBTI', 'MBTI', 'MBTI', 'MBTI', 'MBTI') },
  { id: 'big5', lane: 'test', emoji: '🌊', requires: 'testResult', testId: 'big5', href: (l) => `/${l}/big5/test`, name: L('빅파이브', 'Big Five', 'ビッグファイブ', '大五人格', 'Big Five', 'Big Five') },
  { id: 'enneagram', lane: 'test', emoji: '🔵', requires: 'testResult', testId: 'enneagram', href: (l) => `/${l}/enneagram/test`, name: L('에니어그램', 'Enneagram', 'エニアグラム', '九型人格', 'Ennéagramme', 'Eneagrama') },
  { id: 'riasec', lane: 'test', emoji: '🧭', requires: 'testResult', testId: 'riasec', href: (l) => `/${l}/riasec-career-test/`, name: L('직업흥미(RIASEC)', 'RIASEC', 'RIASEC', 'RIASEC 霍兰德', 'RIASEC', 'RIASEC') },
  { id: 'riasec-quick', lane: 'test', emoji: '🧭', requires: 'testResult', testId: 'riasec-quick', href: (l) => `/${l}/riasec-quick/`, name: L('직업흥미 빠른검사', 'RIASEC (Quick)', 'RIASEC(クイック)', 'RIASEC 快速版', 'RIASEC (rapide)', 'RIASEC (rápido)') },
  { id: 'tci', lane: 'test', emoji: '🧬', requires: 'testResult', testId: 'tci', href: (l) => `/${l}/tci-personality-test/`, name: L('기질·성격(TCI)', 'TCI', 'TCI気質', 'TCI气质', 'TCI', 'TCI') },
  { id: 'hexaco', lane: 'test', emoji: '⬡', requires: 'testResult', testId: 'hexaco', href: (l) => `/${l}/hexaco-personality-test/`, name: L('HEXACO', 'HEXACO', 'HEXACO', 'HEXACO', 'HEXACO', 'HEXACO') },
  { id: 'political', lane: 'test', emoji: '🗳️', requires: 'testResult', testId: 'political', href: (l) => `/${l}/political/test`, name: L('정치성향', 'Political Values', '政治的傾向', '政治倾向', 'Valeurs politiques', 'Valores políticos') },
  { id: 'economics', lane: 'test', emoji: '📊', requires: 'testResult', testId: 'economics', href: (l) => `/${l}/economics-school-test/`, name: L('경제관', 'Economic View', '経済観', '经济观', 'Vision économique', 'Visión económica') },
  { id: 'joseon', lane: 'test', emoji: '🏯', requires: 'testResult', testId: 'joseon', href: (l) => `/${l}/joseon-faction-test/`, name: L('조선붕당', 'Joseon Factions', '朝鮮の党派', '朝鲜党派', 'Factions Joseon', 'Facciones Joseon') },
  { id: 'learning-style', lane: 'test', emoji: '📚', requires: 'testResult', testId: 'learning-style', href: (l) => `/${l}/learning-style-test/`, name: L('학습 유형(VARK)', 'Learning Style (VARK)', '学習タイプ（VARK）', '学习风格（VARK）', 'Style d’apprentissage (VARK)', 'Estilo de aprendizaje (VARK)') },
  { id: 'friendship-style', lane: 'test', emoji: '🫂', requires: 'testResult', testId: 'friendship-style', href: (l) => `/${l}/friendship-style-test/`, name: L('우정 스타일', 'Friendship Style', '友情スタイル', '友情风格', 'Style d’amitié', 'Estilo de amistad') },
  { id: 'conflict-style', lane: 'test', emoji: '🤝', requires: 'testResult', testId: 'conflict-style', href: (l) => `/${l}/conflict-style-test/`, name: L('갈등 스타일', 'Conflict Style', '葛藤スタイル', '冲突风格', 'Style face aux conflits', 'Estilo ante conflictos') },
  { id: 'money-personality', lane: 'test', emoji: '💰', requires: 'testResult', testId: 'money-personality', href: (l) => `/${l}/money-personality-test/`, name: L('머니 성격', 'Money Personality', 'マネー性格', '金钱性格', 'Rapport à l’argent', 'Relación con el dinero') },
  { id: 'spending-habits', lane: 'test', emoji: '🛍️', requires: 'testResult', testId: 'spending-habits', href: (l) => `/${l}/spending-habits-test/`, name: L('소비 습관', 'Spending Habits', '消費習慣', '消费习惯', 'Habitudes de dépense', 'Hábitos de consumo') },
  { id: 'country-match', lane: 'test', emoji: '🗺️', requires: 'testResult', testId: 'country-match', href: (l) => `/${l}/country/match/`, name: L('나에게 맞는 나라', 'Country Match', '合う国', '适合的国家', 'Pays idéal', 'País ideal') },
  { id: 'music-taste', lane: 'test', emoji: '🎧', requires: 'testResult', testId: 'music-taste', href: (l) => `/${l}/music-taste-test/`, name: L('음악 취향', 'Music Taste', '音楽の好み', '音乐品味', 'Goûts musicaux', 'Gustos musicales') },
  { id: 'color-personality', lane: 'test', emoji: '🎨', requires: 'testResult', testId: 'color-personality', href: (l) => `/${l}/color-personality-test/`, name: L('컬러 성격', 'Color Personality', 'カラー性格', '色彩性格', 'Couleurs de personnalité', 'Color y personalidad') },
  { id: 'animal-personality', lane: 'test', emoji: '🦊', requires: 'testResult', testId: 'animal-personality', href: (l) => `/${l}/animal-personality-test/`, name: L('정신 동물', 'Spirit Animal', '精神動物', '守护动物', 'Animal totem', 'Animal interior') },
  { id: 'resilience', lane: 'test', emoji: '🌿', requires: 'testResult', testId: 'resilience', href: (l) => `/${l}/resilience-test/`, name: L('회복탄력성', 'Resilience', 'レジリエンス', '心理韧性', 'Résilience', 'Resiliencia') },
];

// ── Lane 3: 실제 나의 것 (self-chosen — mindmap builder) ──
const CHOSEN: OntologySystem[] = [
  { id: 'keywords', lane: 'chosen', emoji: '🏷️', requires: 'none', href: (l) => `/${l}/ontology/`, name: L('강점 키워드', 'Strength Keywords', '強みキーワード', '优势关键词', 'Mots-clés forces', 'Palabras clave') },
  { id: 'activities', lane: 'chosen', emoji: '🎯', requires: 'none', href: (l) => `/${l}/ontology/`, name: L('하고 싶은 활동', 'Activities', 'やりたい活動', '想做的活动', 'Activités', 'Actividades') },
  { id: 'values', lane: 'chosen', emoji: '💎', requires: 'none', href: (l) => `/${l}/ontology/`, name: L('가치관', 'Values', '価値観', '价值观', 'Valeurs', 'Valores') },
  { id: 'life-sentence', lane: 'chosen', emoji: '📜', requires: 'none', href: (l) => `/${l}/ontology/`, name: L('삶의 문장', 'Life Sentence', '人生の一文', '人生格言', 'Phrase de vie', 'Frase de vida') },
];

export const ONTOLOGY_SYSTEMS: OntologySystem[] = [...INNATE, ...TEST, ...CHOSEN];

// 2026-12-15: 지도 칸 ID와 검사가 실제로 저장하는 testId가 달라 다섯 칸이
// 검사를 끝내도 「완료」로 바뀌지 않았다(tci·hexaco·economics·joseon은
// 11-05 Codex 감사가 찾았고 political은 12-14 고찰에서 새로 찾음).
// 이미 사람들 기기에 저장된 ID를 바꾸면 기록이 끊기므로 저장 쪽은 그대로
// 두고, 읽을 때 별칭으로 맞춘다. 칸 ID 자체도 그대로 남겨 예전 이름으로
// 저장된 기록이 있어도 함께 인정한다.
export const TEST_ID_ALIASES: Readonly<Record<string, readonly string[]>> = {
  tci: ['tci-personality'],
  hexaco: ['hexaco-personality'],
  economics: ['economics-school'],
  joseon: ['joseon-faction'],
  political: ['political-compass'],
};

/** Every stored testId that marks this system as recorded, primary first. */
export function storedTestIdsOf(system: Pick<OntologySystem, 'testId'>): string[] {
  if (!system.testId) return [];
  return [system.testId, ...(TEST_ID_ALIASES[system.testId] ?? [])];
}
export const laneOf = (lane: Lane) => ONTOLOGY_SYSTEMS.filter((s) => s.lane === lane);

// `part` 는 세 lane 을 한 그루의 나무로 읽게 하는 구조 이름이다. 이 페이지는
// 이미 주어진 것 → 재어 본 것 → 직접 고른 것 순으로 쌓여 있으므로, 순서가
// 이미 뿌리에서 잎이다. 넷째 시각화를 그리는 대신 그 사실에 이름을 준다.
//
// 신화 고유명사(이그드라실 등)는 화면에 쓰지 않는다 — 컨셉이지 라벨이 아니다.
// 화면에 나오는 것은 어느 문화권에서나 통하는 보통명사뿐이다.
export const LANE_META: Record<
  Lane,
  { emoji: string; mark: 'root' | 'trunk' | 'leaf'; part: Record<Locale, string>; name: Record<Locale, string>; sub: Record<Locale, string> }
> = {
  innate: { emoji: '🌱', mark: 'root', part: L('뿌리', 'Roots', '根', '根', 'Racines', 'Raíces'), name: L('타고난 것', 'What you were born with', '生まれ持ったもの', '与生俱来', 'Ce qui est inné', 'Lo innato'), sub: L('생년월일·시간·이름에서 계산되는 좌표', 'Coordinates from your birth date, time & name', '生年月日・時間・名前から', '来自生辰与姓名', 'À partir de votre naissance', 'A partir de tu nacimiento') },
  test: { emoji: '🧪', mark: 'trunk', part: L('줄기', 'Trunk', '幹', '干', 'Tronc', 'Tronco'), name: L('테스트로 드러난 것', 'What tests reveal', 'テストで分かるもの', '测验揭示', 'Ce que les tests révèlent', 'Lo que revelan los tests'), sub: L('검사 결과로 확인되는 좌표', 'Coordinates confirmed by assessments', '検査結果で確認', '由测验确认', 'Confirmé par les tests', 'Confirmado por tests') },
  chosen: { emoji: '🎨', mark: 'leaf', part: L('잎', 'Leaves', '葉', '叶', 'Feuilles', 'Hojas'), name: L('실제 나의 것', 'What you choose', '実際の自分', '真实的我', 'Ce que vous choisissez', 'Lo que eliges'), sub: L('내가 직접 고르는 좌표', 'Coordinates you choose yourself', '自分で選ぶ', '你自己选择', 'Vous les choisissez', 'Tú los eliges') },
};
