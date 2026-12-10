import { parseSajuInputState, parseSajuTime, type SajuInputState } from '../../lib/ontology/saju/input-contract';
import { calculateBirthSaju } from '../../lib/ontology/saju/birth-contract';
import { projectSajuCalculator } from '../../lib/ontology/saju/calculator-projection';
import { resolveJeolgiBadgeAtInstant } from '../../lib/ontology/saju/jeolgi-badge';
import React, { useState, useMemo, useEffect, useRef, lazy, Suspense } from 'react';
import { useProfilePrefill } from '../../lib/user/useProfilePrefill';
import { BirthDateField, ProfileGenderField, ProfileTimeField } from '../shared/BirthDateField';
import CityField from '../shared/CityField';
import { analyzeLifeCategories } from '../../lib/ontology/saju/categories';
import type { SajuResult } from '../../lib/ontology/saju/types';
import { CITIES, type City } from '../../lib/ontology/natal/signs';
import {
  createBirthRecord,
  resolveBirthLocation,
  resolveBirthRecord,
  updateBirthRecordFromParts,
  type BirthRecordV2,
} from '../../lib/user/birth-record';
import YongsinSection from './saju/YongsinSection';
import SajuFunCards from './saju/SajuFunCards';
import LifeCategoriesSection from './saju/LifeCategoriesSection';
import FiveElementsOrbit from './saju/FiveElementsOrbit';
import SajuElementCube3D from './saju/SajuElementCube3D';
import { decodeResult } from '../../lib/result-permalink';
import { createEncryptedResultPermalink, readEncryptedResultPermalink } from '../../lib/encrypted-result-permalink';
import { gaEvent } from '../../lib/analytics/ga-event';
import { prefersReducedMotion } from '../../hooks/useMotion';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../ui/card';
import ResultSymbol from '../shared/ResultSymbol';

// Off until OpenAI issues the client ID; the chunk is never fetched while off.
const SIWC_ON = import.meta.env.PUBLIC_SIWC_ENABLED === '1';
const ChatGptInterpretation = lazy(() => import('./saju/ChatGptInterpretation'));

type Locale = 'ko' | 'en' | 'ja' | 'fr' | 'es' | 'zh';

// T6/#32 permalink tool id — must stay stable, it is embedded in shared URLs.
const PERMALINK_TOOL_ID = 'saju-calculator';
// Version 3 encrypted links also carry the resolved birthplace record. The
// historical offset is required to replay solar-term boundaries exactly.


const SHARE_LABELS: Record<Locale, { share: string; shareCopied: string; shareFailed: string; privacyNote: string; legacyTitle: string; legacyBody: string; legacyOpen: string; imageShare: string; imageSharing: string; imagePrivacy: string; actions: string }> = {
  ko: { share: '암호화 링크 공유', shareCopied: '링크를 복사했어요!', shareFailed: '암호화 링크를 만들지 못했어요. 다시 시도해 주세요.', privacyNote: '출생정보는 암호화되며 복호화 키는 링크 조각에만 들어갑니다.', legacyTitle: '예전 형식의 공유 링크예요', legacyBody: '이 평문 링크에는 생년월일시가 복원 가능한 형태로 들어 있습니다. 내용을 확인한 뒤에만 여세요.', legacyOpen: '내용 열기', imageShare: '사주 이미지 저장·공유', imageSharing: '이미지를 준비하고 있어요…', imagePrivacy: '출생정보는 이미지에 포함되지 않습니다.', actions: '결과 저장과 공유' },
  en: { share: 'Share encrypted link', shareCopied: 'Link copied!', shareFailed: 'Could not create an encrypted link. Please try again.', privacyNote: 'Birth details are encrypted; the decryption key stays only in the URL fragment.', legacyTitle: 'This is an older share link', legacyBody: 'This plaintext link can reconstruct birth date and time. Open it only after reviewing this notice.', legacyOpen: 'Open result', imageShare: 'Save or share result image', imageSharing: 'Preparing image…', imagePrivacy: 'Your birth details are not included in the image.', actions: 'Save and share your result' },
  ja: { share: '暗号化リンクを共有', shareCopied: 'リンクをコピーしました!', shareFailed: '暗号化リンクを作成できませんでした。もう一度お試しください。', privacyNote: '出生情報は暗号化され、復号鍵はURLフラグメントだけに入ります。', legacyTitle: '旧形式の共有リンクです', legacyBody: 'この平文リンクから生年月日時を復元できます。確認してから開いてください。', legacyOpen: '結果を開く', imageShare: '結果画像を保存・共有', imageSharing: '画像を準備中…', imagePrivacy: '生年月日時は画像に含まれません。', actions: '結果の保存と共有' },
  fr: { share: 'Partager un lien chiffré', shareCopied: 'Lien copié !', shareFailed: 'Impossible de créer le lien chiffré. Réessayez.', privacyNote: 'Les données de naissance sont chiffrées ; la clé reste uniquement dans le fragment URL.', legacyTitle: 'Ancien format de lien', legacyBody: 'Ce lien en clair permet de reconstituer la date et l’heure de naissance. Ouvrez-le seulement après cet avertissement.', legacyOpen: 'Ouvrir le résultat', imageShare: "Enregistrer ou partager l’image", imageSharing: 'Préparation de l’image…', imagePrivacy: "Les données de naissance ne figurent pas dans l’image.", actions: 'Enregistrer et partager le résultat' },
  es: { share: 'Compartir enlace cifrado', shareCopied: '¡Enlace copiado!', shareFailed: 'No se pudo crear el enlace cifrado. Inténtalo de nuevo.', privacyNote: 'Los datos de nacimiento se cifran; la clave permanece solo en el fragmento de la URL.', legacyTitle: 'Este enlace usa el formato anterior', legacyBody: 'Este enlace en texto claro permite reconstruir la fecha y hora de nacimiento. Ábrelo solo tras revisar este aviso.', legacyOpen: 'Abrir resultado', imageShare: 'Guardar o compartir la imagen', imageSharing: 'Preparando la imagen…', imagePrivacy: 'Los datos de nacimiento no aparecen en la imagen.', actions: 'Guardar y compartir el resultado' },
  zh: { share: '分享加密链接', shareCopied: '链接已复制!', shareFailed: '无法创建加密链接，请重试。', privacyNote: '出生信息会被加密，解密密钥只保留在网址片段中。', legacyTitle: '这是旧格式分享链接', legacyBody: '此明文链接可以还原出生日期和时间。请阅读提示后再打开。', legacyOpen: '打开结果', imageShare: '保存或分享结果图片', imageSharing: '正在生成图片…', imagePrivacy: '图片中不会包含出生信息。', actions: '保存并分享结果' },
};

const LOCATION_COPY: Record<Locale, { required: string; invalid: string; timeNeeded: string; saved: string; clear: string; unknownTime: string }> = {
  ko: { required: '태어난 시각이 있다면 정확한 절기 계산을 위해 출생 도시도 선택해 주세요.', invalid: '이 시각은 출생지의 시간대 전환과 겹쳐요. 정확한 인접 시각을 확인하거나 시각을 비워 주세요.', timeNeeded: '용신과 항목별 해석은 태어난 시각을 알아야 계산할 수 있어요. 절기가 바뀌는 날에는 연주·월주도 실제 출생 시각에 따라 달라질 수 있어요.', saved: '저장된 출생지 시간대를 사용해요', clear: '저장 위치 지우기', unknownTime: '태어난 시각 미상' },
  en: { required: 'Choose a birth city when the birth time is known so solar-term boundaries can be resolved accurately.', invalid: 'This time overlaps a local clock transition. Confirm a nearby exact time or leave the time blank.', timeNeeded: 'A known birth time is required for the element and life-category analysis. On a solar-term transition date, the year or month pillar may also depend on the exact time.', saved: 'Using your saved birthplace time zone', clear: 'Clear saved place', unknownTime: 'Birth time unknown' },
  ja: { required: '出生時刻が分かる場合は、節気の境界を正確に計算するため出生都市も選んでください。', invalid: 'この時刻は現地の時刻変更と重なります。正確な近接時刻を確認するか、時刻を空欄にしてください。', timeNeeded: '用神と項目別の解釈には出生時刻が必要です。節気の切替日には、年柱・月柱も実際の出生時刻で変わる場合があります。', saved: '保存済みの出生地タイムゾーンを使用します', clear: '保存場所を消去', unknownTime: '出生時刻不明' },
  zh: { required: '如果知道出生时间，请选择出生城市，以便准确计算节气边界。', invalid: '该时间与当地时制切换重叠。请确认邻近的准确时间，或将时间留空。', timeNeeded: '用神和分类解读需要准确的出生时间。若出生日期正逢节气交接，年柱或月柱也可能随具体时刻变化。', saved: '正在使用已保存的出生地时区', clear: '清除已保存地点', unknownTime: '出生时间未知' },
  fr: { required: 'Si l’heure de naissance est connue, choisissez aussi la ville afin de calculer précisément les limites des termes solaires.', invalid: 'Cette heure chevauche un changement d’heure local. Confirmez une heure voisine ou laissez l’heure vide.', timeNeeded: 'L’heure de naissance est nécessaire pour l’analyse des éléments et des domaines de vie. Le jour d’un changement de terme solaire, le pilier de l’année ou du mois peut aussi varier selon l’heure exacte.', saved: 'Fuseau du lieu de naissance enregistré utilisé', clear: 'Effacer le lieu enregistré', unknownTime: 'Heure de naissance inconnue' },
  es: { required: 'Si conoces la hora de nacimiento, elige también la ciudad para calcular con precisión los límites de los términos solares.', invalid: 'Esta hora coincide con un cambio horario local. Confirma una hora cercana o deja la hora en blanco.', timeNeeded: 'La hora de nacimiento es necesaria para el análisis de elementos y áreas de vida. En una fecha de cambio de término solar, el pilar del año o del mes también puede variar según la hora exacta.', saved: 'Se usa la zona horaria del lugar guardado', clear: 'Borrar lugar guardado', unknownTime: 'Hora de nacimiento desconocida' },
};

// ─── Heavenly Stems (天干) ────────────────────────────────────────────────────
const STEMS = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
const STEM_NAMES: Record<Locale, string[]> = {
  ko: ['갑', '을', '병', '정', '무', '기', '경', '신', '임', '계'],
  en: ['Jiǎ', 'Yǐ', 'Bǐng', 'Dīng', 'Wù', 'Jǐ', 'Gēng', 'Xīn', 'Rén', 'Guǐ'],
  ja: ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'],
  fr: ['Jiǎ', 'Yǐ', 'Bǐng', 'Dīng', 'Wù', 'Jǐ', 'Gēng', 'Xīn', 'Rén', 'Guǐ'],
  es: ['Jiǎ', 'Yǐ', 'Bǐng', 'Dīng', 'Wù', 'Jǐ', 'Gēng', 'Xīn', 'Rén', 'Guǐ'],
  zh: ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'],
};

// ─── Earthly Branches (地支) ──────────────────────────────────────────────────
const BRANCHES = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
const BRANCH_ANIMALS: Record<Locale, string[]> = {
  ko: ['쥐', '소', '호랑이', '토끼', '용', '뱀', '말', '양', '원숭이', '닭', '개', '돼지'],
  en: ['Rat', 'Ox', 'Tiger', 'Rabbit', 'Dragon', 'Snake', 'Horse', 'Goat', 'Monkey', 'Rooster', 'Dog', 'Pig'],
  ja: ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'],
  fr: ['Rat', 'Bœuf', 'Tigre', 'Lapin', 'Dragon', 'Serpent', 'Cheval', 'Chèvre', 'Singe', 'Coq', 'Chien', 'Cochon'],
  es: ['Rata', 'Buey', 'Tigre', 'Conejo', 'Dragón', 'Serpiente', 'Caballo', 'Cabra', 'Mono', 'Gallo', 'Perro', 'Cerdo'],
  zh: ['鼠', '牛', '虎', '兔', '龙', '蛇', '马', '羊', '猴', '鸡', '狗', '猪'],
};
const BRANCH_EMOJIS = ['🐭', '🐄', '🐯', '🐰', '🐉', '🐍', '🐎', '🐑', '🐒', '🐓', '🐕', '🐷'];

// ─── Five Elements (오행) ──────────────────────────────────────────────────────
const STEM_ELEMENT = ['Wood', 'Wood', 'Fire', 'Fire', 'Earth', 'Earth', 'Metal', 'Metal', 'Water', 'Water'];
const BRANCH_ELEMENT = ['Water', 'Earth', 'Wood', 'Wood', 'Earth', 'Fire', 'Fire', 'Earth', 'Metal', 'Metal', 'Earth', 'Water'];
const ELEMENTS: Record<string, Record<Locale, string>> = {
  Wood: { ko: '목(木)', en: 'Wood 木', ja: '木', fr: 'Bois 木', es: 'Madera 木', zh: '木' },
  Fire: { ko: '화(火)', en: 'Fire 火', ja: '火', fr: 'Feu 火', es: 'Fuego 火', zh: '火' },
  Earth: { ko: '토(土)', en: 'Earth 土', ja: '土', fr: 'Terre 土', es: 'Tierra 土', zh: '土' },
  Metal: { ko: '금(金)', en: 'Metal 金', ja: '金', fr: 'Métal 金', es: 'Metal 金', zh: '金' },
  Water: { ko: '수(水)', en: 'Water 水', ja: '水', fr: 'Eau 水', es: 'Agua 水', zh: '水' },
};
const ELEMENT_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  Wood: { bg: 'bg-surface-subtle', text: 'text-primary', border: 'border-border' },
  Fire: { bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-200' },
  Earth: { bg: 'bg-yellow-50', text: 'text-yellow-700', border: 'border-yellow-200' },
  Metal: { bg: 'bg-card', text: 'text-gray-700', border: 'border-gray-300' },
  Water: { bg: 'bg-surface-subtle', text: 'text-primary', border: 'border-border' },
};
const ELEMENT_BAR_COLORS: Record<string, string> = {
  Wood: 'bg-green-500',
  Fire: 'bg-red-500',
  Earth: 'bg-yellow-500',
  Metal: 'bg-gray-500',
  Water: 'bg-green-500',
};
const ELEMENT_EMOJIS: Record<string, string> = {
  Wood: '🌿', Fire: '🔥', Earth: '🌍', Metal: '⚙️', Water: '💧',
};
const GENERATES: Record<string, string> = {
  Wood: 'Fire',
  Fire: 'Earth',
  Earth: 'Metal',
  Metal: 'Water',
  Water: 'Wood',
};
const CONTROLS: Record<string, string> = {
  Wood: 'Earth',
  Fire: 'Metal',
  Earth: 'Water',
  Metal: 'Wood',
  Water: 'Fire',
};

// ─── Personality traits per element ───────────────────────────────────────────
const ELEMENT_TRAITS: Record<string, Record<Locale, { strengths: string[]; weaknesses: string[]; career: string }>> = {
  Wood: {
    ko: { strengths: ['성장 지향적', '창의적', '인도주의적', '유연함'], weaknesses: ['우유부단', '지나친 이상주의', '고집'], career: '교육, 의료, 환경, 창작' },
    en: { strengths: ['Growth-oriented', 'Creative', 'Humanitarian', 'Flexible'], weaknesses: ['Indecisive', 'Over-idealistic', 'Stubborn'], career: 'Education, healthcare, environment, arts' },
    ja: { strengths: ['成長志向', '創造的', '人道主義的', '柔軟'], weaknesses: ['優柔不断', '過度な理想主義', '頑固'], career: '教育、医療、環境、創作' },
    fr: { strengths: ['Orienté croissance', 'Créatif', 'Humaniste', 'Flexible'], weaknesses: ['Indécis', 'Trop idéaliste', 'Têtu'], career: 'Éducation, santé, environnement, arts' },
    es: { strengths: ['Orientado al crecimiento', 'Creativo', 'Humanitario', 'Flexible'], weaknesses: ['Indeciso', 'Demasiado idealista', 'Terco'], career: 'Educación, salud, medio ambiente, artes' },
    zh: { strengths: ['成长导向', '创造力强', '人道主义', '灵活'], weaknesses: ['优柔寡断', '过度理想化', '固执'], career: '教育、医疗、环境、创作' },
  },
  Fire: {
    ko: { strengths: ['열정적', '카리스마', '직관력', '리더십'], weaknesses: ['성급함', '충동적', '과도한 자신감'], career: '연예, 마케팅, 정치, 스포츠' },
    en: { strengths: ['Passionate', 'Charismatic', 'Intuitive', 'Leadership'], weaknesses: ['Impatient', 'Impulsive', 'Overconfident'], career: 'Entertainment, marketing, politics, sports' },
    ja: { strengths: ['情熱的', 'カリスマ', '直感力', 'リーダーシップ'], weaknesses: ['急ぎ過ぎ', '衝動的', '過信'], career: '芸能、マーケティング、政治、スポーツ' },
    fr: { strengths: ['Passionné(e)', 'Charismatique', 'Intuitif(ve)', 'Leadership'], weaknesses: ['Impatient(e)', 'Impulsif(ve)', 'Trop confiant(e)'], career: 'Divertissement, marketing, politique, sport' },
    es: { strengths: ['Apasionado/a', 'Carismático/a', 'Intuitivo/a', 'Liderazgo'], weaknesses: ['Impaciente', 'Impulsivo/a', 'Demasiado confiado/a'], career: 'Entretenimiento, marketing, política, deporte' },
    zh: { strengths: ['热情', '魅力', '直觉力', '领导力'], weaknesses: ['急躁', '冲动', '过度自信'], career: '娱乐、行销、政治、体育' },
  },
  Earth: {
    ko: { strengths: ['안정적', '신뢰할 수 있는', '실용적', '인내심'], weaknesses: ['보수적', '변화 거부', '느린 결정'], career: '부동산, 금융, 농업, 행정' },
    en: { strengths: ['Stable', 'Trustworthy', 'Practical', 'Patient'], weaknesses: ['Conservative', 'Resistant to change', 'Slow to decide'], career: 'Real estate, finance, agriculture, administration' },
    ja: { strengths: ['安定的', '信頼できる', '実用的', '忍耐強い'], weaknesses: ['保守的', '変化への抵抗', '決断が遅い'], career: '不動産、金融、農業、行政' },
    fr: { strengths: ['Stable', 'Fiable', 'Pratique', 'Patient(e)'], weaknesses: ['Conservateur(trice)', 'Résistance au changement', 'Lent(e) à décider'], career: 'Immobilier, finance, agriculture, administration' },
    es: { strengths: ['Estable', 'Confiable', 'Práctico/a', 'Paciente'], weaknesses: ['Conservador/a', 'Resistente al cambio', 'Lento/a para decidir'], career: 'Inmobiliario, finanzas, agricultura, administración' },
    zh: { strengths: ['稳定', '值得信赖', '务实', '有耐心'], weaknesses: ['保守', '抗拒变化', '决策缓慢'], career: '房地产、金融、农业、行政' },
  },
  Metal: {
    ko: { strengths: ['결단력', '정의감', '체계적', '강한 의지'], weaknesses: ['완고함', '비타협적', '지나친 비판'], career: '법조계, 군/경찰, 금융, 엔지니어링' },
    en: { strengths: ['Decisive', 'Strong sense of justice', 'Systematic', 'Strong will'], weaknesses: ['Stubborn', 'Uncompromising', 'Overly critical'], career: 'Law, military/police, finance, engineering' },
    ja: { strengths: ['決断力', '正義感', '体系的', '強い意志'], weaknesses: ['頑固', '非妥協的', '過度な批判'], career: '法曹界、軍・警察、金融、エンジニアリング' },
    fr: { strengths: ['Décidé(e)', 'Sens de la justice', 'Systématique', 'Volonté forte'], weaknesses: ['Têtu(e)', 'Intransigeant(e)', 'Trop critique'], career: 'Droit, armée/police, finance, ingénierie' },
    es: { strengths: ['Decidido/a', 'Sentido de justicia', 'Sistemático/a', 'Voluntad fuerte'], weaknesses: ['Terco/a', 'Intransigente', 'Demasiado crítico/a'], career: 'Derecho, militar/policía, finanzas, ingeniería' },
    zh: { strengths: ['果断', '正义感强', '有条理', '意志坚定'], weaknesses: ['固执', '不妥协', '过度批评'], career: '法律、军警、金融、工程' },
  },
  Water: {
    ko: { strengths: ['지혜로움', '적응력', '통찰력', '외교적'], weaknesses: ['우유부단', '불안함', '지나친 사색'], career: '철학, 글쓰기, 상담, 외교' },
    en: { strengths: ['Wise', 'Adaptable', 'Insightful', 'Diplomatic'], weaknesses: ['Indecisive', 'Anxious', 'Over-contemplative'], career: 'Philosophy, writing, counseling, diplomacy' },
    ja: { strengths: ['知恵がある', '適応力がある', '洞察力', '外交的'], weaknesses: ['優柔不断', '不安', '過度な思索'], career: '哲学、執筆、カウンセリング、外交' },
    fr: { strengths: ['Sage', 'Adaptable', 'Perspicace', 'Diplomatique'], weaknesses: ['Indécis(e)', 'Anxieux(se)', 'Trop contemplatif(ve)'], career: 'Philosophie, écriture, conseil, diplomatie' },
    es: { strengths: ['Sabio/a', 'Adaptable', 'Perspicaz', 'Diplomático/a'], weaknesses: ['Indeciso/a', 'Ansioso/a', 'Demasiado contemplativo/a'], career: 'Filosofía, escritura, asesoramiento, diplomacia' },
    zh: { strengths: ['智慧', '适应力强', '洞察力', '外交手腕'], weaknesses: ['优柔寡断', '焦虑', '过度沉思'], career: '哲学、写作、咨询、外交' },
  },
};

// ─── Lucky number based on dominant element ───────────────────────────────────
const LUCKY: Record<string, Record<Locale, { colors: string; numbers: string; directions: string }>> = {
  Wood: {
    ko: { colors: '초록, 파랑', numbers: '3, 8', directions: '동쪽' },
    en: { colors: 'Green, Blue', numbers: '3, 8', directions: 'East' },
    ja: { colors: '緑、青', numbers: '3、8', directions: '東' },
    fr: { colors: 'Vert, Bleu', numbers: '3, 8', directions: 'Est' },
    es: { colors: 'Verde, Azul', numbers: '3, 8', directions: 'Este' },
    zh: { colors: '绿色、蓝色', numbers: '3、8', directions: '东方' },
  },
  Fire: {
    ko: { colors: '빨강, 보라', numbers: '2, 7', directions: '남쪽' },
    en: { colors: 'Red, Purple', numbers: '2, 7', directions: 'South' },
    ja: { colors: '赤、紫', numbers: '2、7', directions: '南' },
    fr: { colors: 'Rouge, Violet', numbers: '2, 7', directions: 'Sud' },
    es: { colors: 'Rojo, Morado', numbers: '2, 7', directions: 'Sur' },
    zh: { colors: '红色、紫色', numbers: '2、7', directions: '南方' },
  },
  Earth: {
    ko: { colors: '노랑, 갈색', numbers: '5, 10', directions: '중앙' },
    en: { colors: 'Yellow, Brown', numbers: '5, 10', directions: 'Center' },
    ja: { colors: '黄色、茶色', numbers: '5、10', directions: '中央' },
    fr: { colors: 'Jaune, Brun', numbers: '5, 10', directions: 'Centre' },
    es: { colors: 'Amarillo, Marrón', numbers: '5, 10', directions: 'Centro' },
    zh: { colors: '黄色、棕色', numbers: '5、10', directions: '中央' },
  },
  Metal: {
    ko: { colors: '흰색, 금색', numbers: '4, 9', directions: '서쪽' },
    en: { colors: 'White, Gold', numbers: '4, 9', directions: 'West' },
    ja: { colors: '白、金', numbers: '4、9', directions: '西' },
    fr: { colors: 'Blanc, Or', numbers: '4, 9', directions: 'Ouest' },
    es: { colors: 'Blanco, Dorado', numbers: '4, 9', directions: 'Oeste' },
    zh: { colors: '白色、金色', numbers: '4、9', directions: '西方' },
  },
  Water: {
    ko: { colors: '검정, 파랑', numbers: '1, 6', directions: '북쪽' },
    en: { colors: 'Black, Blue', numbers: '1, 6', directions: 'North' },
    ja: { colors: '黒、青', numbers: '1、6', directions: '北' },
    fr: { colors: 'Noir, Bleu', numbers: '1, 6', directions: 'Nord' },
    es: { colors: 'Negro, Azul', numbers: '1, 6', directions: 'Norte' },
    zh: { colors: '黑色、蓝色', numbers: '1、6', directions: '北方' },
  },
};

const L: Record<Locale, {
  title: string; subtitle: string;
  birthDate: string; birthTime: string;
  calcBtn: string; resetBtn: string;
  unknownTime: string;
  fourPillars: string; yearPillar: string; monthPillar: string; dayPillar: string; hourPillar: string;
  stem: string; branch: string; animal: string; element: string;
  dominantElement: string; strengths: string; weaknesses: string; career: string;
  luckyColors: string; luckyNumbers: string; luckyDirections: string;
  disclaimer: string;
  methodNote: string;
}> = {
  ko: {
    title: '사주 계산기', subtitle: '사주팔자(四柱八字) — 생년월일시 기반 운명 분석',
    birthDate: '생년월일', birthTime: '태어난 시각',
    calcBtn: '사주 보기', resetBtn: '초기화',
    unknownTime: '모름',
    fourPillars: '사주 (四柱)', yearPillar: '년주(年柱)', monthPillar: '월주(月柱)', dayPillar: '일주(日柱)', hourPillar: '시주(時柱)',
    stem: '천간', branch: '지지', animal: '띠', element: '오행',
    dominantElement: '주요 오행', strengths: '강점', weaknesses: '약점', career: '적합 직업',
    luckyColors: '행운의 색', luckyNumbers: '행운의 숫자', luckyDirections: '행운의 방위',
    disclaimer: '사주는 동양의 전통적인 운명론으로, 과학적 근거가 없어요. 재미와 자기 이해의 도구로만 활용하세요.',
    methodNote: '2026년 9월부터 연주·월주를 절기(節氣) 기준으로 계산합니다. 이전에는 달력상 연도·월을 썼기 때문에 예전에 저장하거나 공유한 결과와 다를 수 있습니다.',
  },
  en: {
    title: 'Saju Palja Calculator', subtitle: 'Free Korean Four Pillars birth chart reading',
    birthDate: 'Birth date', birthTime: 'Birth time',
    calcBtn: 'Read My Saju', resetBtn: 'Reset',
    unknownTime: 'Unknown',
    fourPillars: 'Four Pillars (사주)', yearPillar: 'Year Pillar', monthPillar: 'Month Pillar', dayPillar: 'Day Pillar', hourPillar: 'Hour Pillar',
    stem: 'Heavenly Stem', branch: 'Earthly Branch', animal: 'Zodiac', element: 'Element',
    dominantElement: 'Dominant Element', strengths: 'Strengths', weaknesses: 'Weaknesses', career: 'Suited Careers',
    luckyColors: 'Lucky Colors', luckyNumbers: 'Lucky Numbers', luckyDirections: 'Lucky Directions',
    disclaimer: 'Saju is a traditional East Asian fortune-telling art with no scientific basis. Use it only for fun and self-reflection.',
    methodNote: 'Since September 2026, the year and month pillars follow solar terms. Earlier versions used the calendar year and month, so a result you saved or shared before may differ.',
  },
  ja: {
    title: '四柱推命計算機', subtitle: '生年月日時から運命を分析',
    birthDate: '生年月日', birthTime: '出生時刻',
    calcBtn: '四柱推命を見る', resetBtn: 'リセット',
    unknownTime: '不明',
    fourPillars: '四柱八字', yearPillar: '年柱', monthPillar: '月柱', dayPillar: '日柱', hourPillar: '時柱',
    stem: '天干', branch: '地支', animal: '干支', element: '五行',
    dominantElement: '主な五行', strengths: '長所', weaknesses: '短所', career: '適性',
    luckyColors: '幸運の色', luckyNumbers: '幸運の数字', luckyDirections: '幸運の方角',
    disclaimer: '四柱推命は東洋の伝統的な占術であり、科学的根拠はありません。楽しみと自己理解のツールとしてのみご利用ください。',
    methodNote: '2026年9月より年柱・月柱を節気基準で計算します。以前は暦上の年・月を用いていたため、過去に保存・共有した結果と異なる場合があります。',
  },
  fr: {
    title: 'Calculateur Saju (사주)', subtitle: "Quatre Piliers du Destin — Analyse de la carte natale",
    birthDate: 'Date de naissance', birthTime: 'Heure de naissance',
    calcBtn: 'Lire mon Saju', resetBtn: 'Réinitialiser',
    unknownTime: 'Inconnu(e)',
    fourPillars: 'Quatre Piliers (사주)', yearPillar: 'Pilier Année', monthPillar: 'Pilier Mois', dayPillar: 'Pilier Jour', hourPillar: 'Pilier Heure',
    stem: 'Tige céleste', branch: 'Branche terrestre', animal: 'Zodiaque', element: 'Élément',
    dominantElement: 'Élément dominant', strengths: 'Points forts', weaknesses: 'Points faibles', career: 'Carrières adaptées',
    luckyColors: 'Couleurs porte-bonheur', luckyNumbers: 'Chiffres porte-bonheur', luckyDirections: 'Directions porte-bonheur',
    disclaimer: "Le Saju est un art divinatoire traditionnel est-asiatique sans base scientifique. Utilisez-le uniquement pour le plaisir et la réflexion personnelle.",
    methodNote: 'Depuis septembre 2026, les piliers de l’année et du mois suivent les termes solaires. Les versions précédentes utilisaient l’année et le mois du calendrier : un résultat enregistré ou partagé auparavant peut différer.',
  },
  es: {
    title: 'Calculadora Saju (사주)', subtitle: 'Cuatro Pilares del Destino — Análisis de carta natal',
    birthDate: 'Fecha de nacimiento', birthTime: 'Hora de nacimiento',
    calcBtn: 'Leer mi Saju', resetBtn: 'Reiniciar',
    unknownTime: 'Desconocido',
    fourPillars: 'Cuatro Pilares (사주)', yearPillar: 'Pilar Año', monthPillar: 'Pilar Mes', dayPillar: 'Pilar Día', hourPillar: 'Pilar Hora',
    stem: 'Tronco celestial', branch: 'Rama terrestre', animal: 'Zodíaco', element: 'Elemento',
    dominantElement: 'Elemento dominante', strengths: 'Fortalezas', weaknesses: 'Debilidades', career: 'Carreras adecuadas',
    luckyColors: 'Colores de suerte', luckyNumbers: 'Números de suerte', luckyDirections: 'Direcciones de suerte',
    disclaimer: 'El Saju es un arte adivinatorio tradicional de Asia Oriental sin base científica. Úsalo solo para entretenimiento y reflexión.',
    methodNote: 'Desde septiembre de 2026, los pilares de año y mes siguen los términos solares. Antes se usaban el año y el mes del calendario, así que un resultado que guardaste o compartiste puede diferir.',
  },
  zh: {
    title: '四柱推命计算机', subtitle: '依生年月日时分析四柱八字',
    birthDate: '出生日期', birthTime: '出生时间',
    calcBtn: '查看我的四柱', resetBtn: '重置',
    unknownTime: '不知道',
    fourPillars: '四柱 (사주)', yearPillar: '年柱', monthPillar: '月柱', dayPillar: '日柱', hourPillar: '时柱',
    stem: '天干', branch: '地支', animal: '生肖', element: '五行',
    dominantElement: '主要五行', strengths: '优点', weaknesses: '缺点', career: '适合职业',
    luckyColors: '幸运颜色', luckyNumbers: '幸运数字', luckyDirections: '幸运方向',
    disclaimer: '四柱推命是东亚传统占术，没有科学依据。请仅用于娱乐和自我认识。',
    methodNote: '自2026年9月起，年柱与月柱按节气计算。此前使用历法上的年份与月份，因此与您先前保存或分享的结果可能不同。',
  },
};

const ELEMENT_ORDER = ['Wood', 'Fire', 'Earth', 'Metal', 'Water'] as const;

/** Localized display names for the 24 절기 (keyed by Korean canonical name). */
const JEOLGI_LABELS: Record<Locale, Record<string, string>> = {
  ko: {
    입춘: '입춘', 우수: '우수', 경칩: '경칩', 춘분: '춘분', 청명: '청명', 곡우: '곡우',
    입하: '입하', 소만: '소만', 망종: '망종', 하지: '하지', 소서: '소서', 대서: '대서',
    입추: '입추', 처서: '처서', 백로: '백로', 추분: '추분', 한로: '한로', 상강: '상강',
    입동: '입동', 소설: '소설', 대설: '대설', 동지: '동지', 소한: '소한', 대한: '대한',
  },
  en: {
    입춘: 'Ipchun (Start of Spring)', 우수: 'Usu (Rain Water)', 경칩: 'Gyeongchip (Awakening of Insects)', 춘분: 'Chunbun (Spring Equinox)', 청명: 'Cheongmyeong (Clear and Bright)', 곡우: 'Gogu (Grain Rain)',
    입하: 'Ipha (Start of Summer)', 소만: 'Soman (Grain Full)', 망종: 'Mangjong (Grain in Ear)', 하지: 'Haji (Summer Solstice)', 소서: 'Soseo (Minor Heat)', 대서: 'Daeseo (Major Heat)',
    입추: 'Ipchu (Start of Autumn)', 처서: 'Cheoseo (End of Heat)', 백로: 'Baekro (White Dew)', 추분: 'Chubun (Autumn Equinox)', 한로: 'Hanro (Cold Dew)', 상강: 'Sanggang (Frost Descent)',
    입동: 'Ipdong (Start of Winter)', 소설: 'Soseol (Minor Snow)', 대설: 'Daeseol (Major Snow)', 동지: 'Dongji (Winter Solstice)', 소한: 'Sohan (Minor Cold)', 대한: 'Daehan (Major Cold)',
  },
  ja: {
    입춘: '立春', 우수: '雨水', 경칩: '啓蟄', 춘분: '春分', 청명: '清明', 곡우: '穀雨',
    입하: '立夏', 소만: '小満', 망종: '芒種', 하지: '夏至', 소서: '小暑', 대서: '大暑',
    입추: '立秋', 처서: '処暑', 백로: '白露', 추분: '秋分', 한로: '寒露', 상강: '霜降',
    입동: '立冬', 소설: '小雪', 대설: '大雪', 동지: '冬至', 소한: '小寒', 대한: '大寒',
  },
  fr: {
    입춘: 'Début du printemps', 우수: 'Eau de pluie', 경칩: 'Réveil des insectes', 춘분: 'Équinoxe de printemps', 청명: 'Clarté pure', 곡우: 'Pluie des céréales',
    입하: 'Début de l’été', 소만: 'Petites pleines', 망종: 'Grains en épi', 하지: 'Solstice d’été', 소서: 'Petite chaleur', 대서: 'Grande chaleur',
    입추: 'Début de l’automne', 처서: 'Fin de la chaleur', 백로: 'Rosée blanche', 추분: 'Équinoxe d’automne', 한로: 'Rosée froide', 상강: 'Descente du givre',
    입동: 'Début de l’hiver', 소설: 'Petite neige', 대설: 'Grande neige', 동지: 'Solstice d’hiver', 소한: 'Petit froid', 대한: 'Grand froid',
  },
  es: {
    입춘: 'Inicio de la primavera', 우수: 'Agua de lluvia', 경칩: 'Despertar de insectos', 춘분: 'Equinoccio de primavera', 청명: 'Claridad pura', 곡우: 'Lluvia de grano',
    입하: 'Inicio del verano', 소만: 'Grano lleno', 망종: 'Grano en espiga', 하지: 'Solsticio de verano', 소서: 'Calor menor', 대서: 'Calor mayor',
    입추: 'Inicio del otoño', 처서: 'Fin del calor', 백로: 'Rocío blanco', 추분: 'Equinoccio de otoño', 한로: 'Rocío frío', 상강: 'Descenso de la escarcha',
    입동: 'Inicio del invierno', 소설: 'Nieve menor', 대설: 'Nieve mayor', 동지: 'Solsticio de invierno', 소한: 'Frío menor', 대한: 'Frío mayor',
  },
  zh: {
    입춘: '立春', 우수: '雨水', 경칩: '惊蛰', 춘분: '春分', 청명: '清明', 곡우: '谷雨',
    입하: '立夏', 소만: '小满', 망종: '芒种', 하지: '夏至', 소서: '小暑', 대서: '大暑',
    입추: '立秋', 처서: '处暑', 백로: '白露', 추분: '秋分', 한로: '寒露', 상강: '霜降',
    입동: '立冬', 소설: '小雪', 대설: '大雪', 동지: '冬至', 소한: '小寒', 대한: '大寒',
  },
};

const READING_COPY: Record<Locale, {
  readingMap: string;
  readingMapDesc: string;
  balanceTitle: string;
  abundance: string;
  scarcity: string;
  missing: string;
  noMissing: string;
  profileChanges: string;
  profileChangesDesc: string;
  howToRead: string;
  readSteps: string[];
  relationTitle: string;
  relationDesc: string;
  generates: string;
  controls: string;
  balanceQuestions: string;
  balanceQuestionItems: string[];
  quickAnswerTitle: string;
  quickAnswerBody: string;
  monthlyCta: string;
  jeolgiBadgeLabel: string;
  jeolgiOnsetLabel: string;
  jeolgiSourceKasi: string;
  jeolgiSourceLocal: string;
  jeolgiUnavailable: string;
  copySummary: string;
  copiedSummary: string;
}> = {
  ko: {
    readingMap: '사주 해석 지도',
    readingMapDesc: '네 기둥은 한 줄의 결론보다 위치와 균형을 함께 볼 때 더 자연스럽게 읽힙니다.',
    quickAnswerTitle: '내 오행 한눈에 보기',
    quickAnswerBody: '당신의 사주에서 가장 강하게 드러나는 오행은 %s입니다.',
    monthlyCta: '이번 달 사주 운세 보기',
    jeolgiBadgeLabel: '해당·직전 절기',
    jeolgiOnsetLabel: '절입일',
    jeolgiSourceKasi: '한국천문연구원 특일 정보',
    jeolgiSourceLocal: '절기 계산(로컬)',
    jeolgiUnavailable: '미제공',
    balanceTitle: '오행 균형',
    abundance: '강하게 드러나는 오행',
    scarcity: '보완하면 좋은 오행',
    missing: '비어 있는 오행',
    noMissing: '비어 있는 오행 없음',
    profileChanges: '성향은 시간에 따라 바뀝니다',
    profileChangesDesc: '사주는 태어난 순간의 상징 지도를 보여주지만, 실제 성향은 환경, 습관, 관계, 선택에 따라 계속 변합니다. 결과를 고정된 판정이 아니라 현재 나를 돌아보는 언어로 사용해 주세요.',
    howToRead: '읽는 순서',
    readSteps: ['일간으로 나의 중심을 봅니다.', '월주로 계절과 사회적 리듬을 봅니다.', '오행의 과다와 부족을 함께 봅니다.'],
    relationTitle: '오행 생극 관계',
    relationDesc: '가장 강한 오행이 무엇을 밀어주고 무엇을 조절하려는지 보면 해석의 방향이 선명해집니다.',
    generates: '생하는 오행',
    controls: '극하는 오행',
    balanceQuestions: '보완 질문',
    balanceQuestionItems: ['강한 오행이 생활에서 과하게 드러나는 장면은?', '부족한 오행을 행동·환경·관계로 보완할 방법은?', '최근 스트레스가 특정 오행의 약점처럼 나타나지는 않는가?'],
    copySummary: '오행 요약 복사',
    copiedSummary: '요약 복사 완료!',
  },
  en: {
    readingMap: 'Saju Reading Map',
    readingMapDesc: 'The four pillars read best when position and balance are considered together.',
    quickAnswerTitle: 'Your Five Elements at a Glance',
    quickAnswerBody: 'The most strongly expressed element in your saju is %s.',
    monthlyCta: "See this month's saju fortune",
    jeolgiBadgeLabel: 'Current / preceding solar term',
    jeolgiOnsetLabel: 'Term onset',
    jeolgiSourceKasi: 'KASI Special Days (SpcdeInfo)',
    jeolgiSourceLocal: 'Local solar-term calculation',
    jeolgiUnavailable: 'Not available',
    balanceTitle: 'Five Element Balance',
    abundance: 'Strongly expressed element',
    scarcity: 'Element to support',
    missing: 'Missing element',
    noMissing: 'No missing element',
    profileChanges: 'Traits can change over time',
    profileChangesDesc: 'Saju shows a symbolic map of birth, while real personality keeps changing through environment, habits, relationships, and choices.',
    howToRead: 'Reading Order',
    readSteps: ['Start from the day stem as the self point.', 'Use the month pillar for season and social rhythm.', 'Read abundance and scarcity together.'],
    relationTitle: 'Element Generation and Control',
    relationDesc: 'Read what the strongest element supports and what it regulates to find a clearer interpretation path.',
    generates: 'Generates',
    controls: 'Controls',
    balanceQuestions: 'Balancing Questions',
    balanceQuestionItems: ['Where does the strong element show up too intensely?', 'How can the weaker element be supported through habits, place, or relationships?', 'Does recent stress resemble the shadow side of one element?'],
    copySummary: 'Copy Element Summary',
    copiedSummary: 'Summary copied!',
  },
  ja: {
    readingMap: '四柱の読み方マップ',
    readingMapDesc: '四柱は結論だけでなく、位置と五行の均衡を合わせて見ると読みやすくなります。',
    quickAnswerTitle: '五行をひと目で',
    quickAnswerBody: 'あなたの四柱で最も強く出る五行は%sです。',
    monthlyCta: '今月の四柱運勢を見る',
    jeolgiBadgeLabel: '該当・直前の節気',
    jeolgiOnsetLabel: '節入日',
    jeolgiSourceKasi: '韓国天文研究院 特日情報',
    jeolgiSourceLocal: '節気のローカル計算',
    jeolgiUnavailable: '未提供',
    balanceTitle: '五行バランス',
    abundance: '強く出る五行',
    scarcity: '補うとよい五行',
    missing: '不足している五行',
    noMissing: '不足している五行なし',
    profileChanges: '性向は時間とともに変化します',
    profileChangesDesc: '四柱は出生時の象徴地図であり、実際の性向は環境、習慣、関係、選択によって変わり続けます。',
    howToRead: '読む順序',
    readSteps: ['日干を自分の中心として見ます。', '月柱で季節と社会的リズムを見ます。', '五行の多さと少なさを一緒に見ます。'],
    relationTitle: '五行の相生・相剋',
    relationDesc: '強い五行が何を生み、何を調整するかを見ると解釈の方向が見えます。',
    generates: '生じる五行',
    controls: '剋する五行',
    balanceQuestions: 'バランスの問い',
    balanceQuestionItems: ['強い五行が過剰に出る場面は？', '弱い五行を習慣・環境・関係で補う方法は？', '最近のストレスは特定の五行の影として出ていないか？'],
    copySummary: '五行の要約をコピー',
    copiedSummary: '要約をコピーしました!',
  },
  fr: {
    readingMap: 'Carte de lecture Saju',
    readingMapDesc: 'Les quatre piliers se lisent mieux en croisant position et équilibre.',
    quickAnswerTitle: 'Vos cinq éléments en un coup d’œil',
    quickAnswerBody: 'Dans votre Saju, l’élément le plus fortement exprimé est %s.',
    monthlyCta: 'Voir la fortune Saju de ce mois',
    jeolgiBadgeLabel: 'Terme solaire courant / précédent',
    jeolgiOnsetLabel: 'Date d’entrée',
    jeolgiSourceKasi: 'Jours spéciaux KASI (SpcdeInfo)',
    jeolgiSourceLocal: 'Calcul local des termes solaires',
    jeolgiUnavailable: 'Non fourni',
    balanceTitle: 'Équilibre des cinq éléments',
    abundance: 'Élément fortement exprimé',
    scarcity: 'Élément à soutenir',
    missing: 'Élément absent',
    noMissing: 'Aucun élément absent',
    profileChanges: 'Les tendances changent avec le temps',
    profileChangesDesc: 'Le Saju est une carte symbolique de naissance; la personnalité réelle évolue avec le contexte, les habitudes, les relations et les choix.',
    howToRead: 'Ordre de lecture',
    readSteps: ['Commencez par la tige du jour.', 'Lisez le pilier du mois comme saison et rythme social.', 'Comparez abondance et manque.'],
    relationTitle: 'Génération et contrôle des éléments',
    relationDesc: "Observez ce que l'élément fort soutient et ce qu'il régule pour orienter la lecture.",
    generates: 'Génère',
    controls: 'Contrôle',
    balanceQuestions: "Questions d'équilibre",
    balanceQuestionItems: ["Où l'élément fort devient-il excessif ?", "Comment soutenir l'élément faible par les habitudes, le lieu ou les relations ?", 'Le stress récent ressemble-t-il à une ombre élémentaire ?'],
    copySummary: 'Copier le résumé des 5 éléments',
    copiedSummary: 'Résumé copié !',
  },
  es: {
    readingMap: 'Mapa de lectura Saju',
    readingMapDesc: 'Los cuatro pilares se leen mejor al combinar posición y equilibrio.',
    quickAnswerTitle: 'Tus cinco elementos de un vistazo',
    quickAnswerBody: 'En tu Saju, el elemento más expresado es %s.',
    monthlyCta: 'Ver la fortuna Saju de este mes',
    jeolgiBadgeLabel: 'Término solar actual / previo',
    jeolgiOnsetLabel: 'Inicio del término',
    jeolgiSourceKasi: 'Días especiales KASI (SpcdeInfo)',
    jeolgiSourceLocal: 'Cálculo local de términos solares',
    jeolgiUnavailable: 'No disponible',
    balanceTitle: 'Equilibrio de los cinco elementos',
    abundance: 'Elemento más expresado',
    scarcity: 'Elemento a reforzar',
    missing: 'Elemento ausente',
    noMissing: 'Sin elementos ausentes',
    profileChanges: 'Las tendencias cambian con el tiempo',
    profileChangesDesc: 'Saju muestra un mapa simbólico de nacimiento; la personalidad real cambia con ambiente, hábitos, relaciones y decisiones.',
    howToRead: 'Orden de lectura',
    readSteps: ['Empieza por el tronco del día.', 'Lee el pilar del mes como estación y ritmo social.', 'Observa abundancia y carencia juntas.'],
    relationTitle: 'Generación y control de elementos',
    relationDesc: 'Observa qué apoya el elemento fuerte y qué regula para aclarar la lectura.',
    generates: 'Genera',
    controls: 'Controla',
    balanceQuestions: 'Preguntas de equilibrio',
    balanceQuestionItems: ['¿Dónde aparece demasiado fuerte el elemento dominante?', '¿Cómo apoyar el elemento débil con hábitos, lugar o relaciones?', '¿El estrés reciente se parece al lado difícil de un elemento?'],
    copySummary: 'Copiar resumen de 5 elementos',
    copiedSummary: '¡Resumen copiado!',
  },
  zh: {
    readingMap: '四柱解读地图',
    readingMapDesc: '四柱不只看单一结论，也要合看位置与五行平衡。',
    quickAnswerTitle: '一眼看懂我的五行',
    quickAnswerBody: '你的四柱中最强的五行是%s。',
    monthlyCta: '查看本月四柱运势',
    jeolgiBadgeLabel: '对应／直前节气',
    jeolgiOnsetLabel: '节气交节日',
    jeolgiSourceKasi: '韩国天文研究院特日信息',
    jeolgiSourceLocal: '本地节气计算',
    jeolgiUnavailable: '未提供',
    balanceTitle: '五行平衡',
    abundance: '较强的五行',
    scarcity: '可补足的五行',
    missing: '缺少的五行',
    noMissing: '没有缺少的五行',
    profileChanges: '性向会随时间改变',
    profileChangesDesc: '四柱呈现出生时的象征地图；真实性格会因环境、习惯、关系与选择而持续变化。',
    howToRead: '解读顺序',
    readSteps: ['先看日干作为自我中心。', '再看月柱代表季节与社会节奏。', '同时观察五行的多与少。'],
    relationTitle: '五行生克关系',
    relationDesc: '看最强五行生什么、克什么，可以更清楚地找到解读方向。',
    generates: '相生',
    controls: '相克',
    balanceQuestions: '平衡提问',
    balanceQuestionItems: ['较强的五行在哪些生活场景中过度表现？', '较弱的五行能否透过习惯、环境或关系补足？', '最近的压力是否像某个五行的阴影面？'],
    copySummary: '复制五行分析摘要',
    copiedSummary: '摘要已复制!',
  },
};

const PILLAR_ROLES: Record<Locale, Record<string, string>> = {
  ko: {
    year: '가문, 초년기, 큰 배경',
    month: '사회성, 직업 리듬, 계절감',
    day: '나 자신과 관계의 중심',
    hour: '후반기, 자녀, 잠재력',
  },
  en: {
    year: 'Ancestry, early life, wider background',
    month: 'Social style, work rhythm, season',
    day: 'Self point and close relationships',
    hour: 'Later life, children, latent potential',
  },
  ja: {
    year: '家系、幼少期、大きな背景',
    month: '社会性、仕事のリズム、季節感',
    day: '自分自身と親密な関係',
    hour: '晩年、子ども、潜在力',
  },
  fr: {
    year: 'Origines, enfance, arrière-plan',
    month: 'Style social, rythme de travail, saison',
    day: 'Point du soi et relations proches',
    hour: 'Vie tardive, enfants, potentiel latent',
  },
  es: {
    year: 'Origen, primeros años, contexto amplio',
    month: 'Estilo social, ritmo laboral, estación',
    day: 'Centro personal y relaciones cercanas',
    hour: 'Vida posterior, hijos, potencial latente',
  },
  zh: {
    year: '家族、早年、大背景',
    month: '社会性、工作节奏、季节感',
    day: '自我中心与亲密关系',
    hour: '后半生、子女、潜能',
  },
};

export default function SajuCalculator({ locale = 'ko' }: { locale?: Locale }) {
  const t = L[locale] ?? L.ko;
  const reading = READING_COPY[locale] ?? READING_COPY.ko;
  const roles = PILLAR_ROLES[locale] ?? PILLAR_ROLES.ko;
  const shareLabels = SHARE_LABELS[locale] ?? SHARE_LABELS.en;
  const locationCopy = LOCATION_COPY[locale] ?? LOCATION_COPY.en;

  const [year, setYear] = useState(1990);
  const [month, setMonth] = useState(6);
  const [day, setDay] = useState(15);
  const [hour, setHour] = useState<number | null>(null);
  const [minute, setMinute] = useState<number | null>(null);
  const dateValue = `${String(year).padStart(4, '0')}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  const timeValue = hour !== null ? `${String(hour).padStart(2, '0')}:${String(minute ?? 0).padStart(2, '0')}` : '';
  function handleDateChange(v: string) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v);
    if (!m) return;
    setYear(Number(m[1]));
    setMonth(Number(m[2]));
    setDay(Number(m[3]));
    setDone(false);
  }
  function handleTimeChange(v: string) {
    const time = parseSajuTime(v);
    if (!time) return;
    setHour(time.hour);
    setMinute(time.minute);
    setDone(false);
  }
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [done, setDone] = useState(false);
  const [shareCopied, setShareCopied] = useState(false);
  const [shareFailed, setShareFailed] = useState(false);
  const [legacyShare, setLegacyShare] = useState<SajuInputState | null>(null);
  const [imageSharing, setImageSharing] = useState(false);
  const [elementSummaryCopied, setElementSummaryCopied] = useState(false);
  const [selectedCity, setSelectedCity] = useState<City | null>(null);
  const [cityId, setCityId] = useState('');
  const [locationError, setLocationError] = useState('');
  const [calculationRecord, setCalculationRecord] = useState<BirthRecordV2 | null>(null);
  const [sharedRecord, setSharedRecord] = useState<BirthRecordV2 | null>(null);
  const [savedLocationRecord, setSavedLocationRecord] = useState<BirthRecordV2 | null>(null);
  const [ignoreProfileLocation, setIgnoreProfileLocation] = useState(false);
  const restoredFromPermalink = useRef(false);
  const resultTopRef = useRef<HTMLDivElement>(null);

  // 온톨로지에서 입력한 프로필(생년월일·시·성별)을 재사용 — 재입력 제거.
  const { profile, parsed, saveBirthRecord, setProfile } = useProfilePrefill();
  const [prefilled, setPrefilled] = useState(false);
  useEffect(() => {
    if (prefilled || !parsed) return;
    setYear(parsed.year);
    setMonth(parsed.month);
    setDay(parsed.day);
    setHour(parsed.hour);
    setMinute(parsed.hour === null ? null : (parsed.minute ?? 0));
    const record = resolveBirthRecord(profile);
    const city = CITIES.find((candidate) => candidate.zoneId === record?.zoneId && candidate.lon === record?.longitude) ?? null;
    setSelectedCity(city);
    setCityId(city?.id ?? '');
    setSavedLocationRecord(city ? null : record?.zoneId ? record : null);
    setIgnoreProfileLocation(false);
    if (profile.gender === 'male' || profile.gender === 'female') setGender(profile.gender);
    setPrefilled(true);
  }, [parsed, profile.gender, prefilled]);

  // T6/#32: entering via a shared #r= permalink restores the sender's exact
  // birth inputs and jumps straight to the result view — skipping input and
  // (deliberately) skipping saveBirth(), so a shared link never overwrites
  // the viewer's own locally-saved profile. Runs after the profile-prefill
  // effect above so a permalink always wins over the viewer's own saved data.
  function restoreSharedState(value: unknown) {
    const s = parseSajuInputState(value);
    if (!s) return;
    restoredFromPermalink.current = true;
    setYear(s.year);
    setMonth(s.month);
    setDay(s.day);
    setHour(s.hour);
    setMinute(s.minute);
    const record = s.schemaVersion === 3 ? s.birthRecord : null;
    setSharedRecord(record);
    setCalculationRecord(record);
    const city = CITIES.find((candidate) => candidate.zoneId === record?.zoneId && candidate.lon === record?.longitude) ?? null;
    setSelectedCity(city);
    setCityId(city?.id ?? '');
    setSavedLocationRecord(city ? null : record?.zoneId ? record : null);
    setIgnoreProfileLocation(false);
    if (s.gender === 'male' || s.gender === 'female') setGender(s.gender);
    setPrefilled(true); // block the profile-prefill effect above from overwriting this
    if (record || s.hour === null) {
      if (!record) {
        const dateOnlyRecord = createBirthRecord({
          civilDate: `${String(s.year).padStart(4, '0')}-${String(s.month).padStart(2, '0')}-${String(s.day).padStart(2, '0')}`,
          civilTime: null,
          needsConfirmation: true,
        });
        setCalculationRecord(dateOnlyRecord);
      }
      setDone(true);
    } else {
      setLocationError(locationCopy.required);
      setDone(false);
    }
  }

  useEffect(() => {
    const restore = async () => {
      const id = new URL(window.location.href).searchParams.get('result');
      if (id) {
        const encrypted = await readEncryptedResultPermalink(id, window.location.hash);
        if (encrypted.ok && encrypted.result.toolId === PERMALINK_TOOL_ID) restoreSharedState(encrypted.result.state);
        return;
      }
      const decoded = decodeResult<unknown>(window.location.hash);
      if (decoded?.toolId !== PERMALINK_TOOL_ID || !decoded.state) return;
      const legacy = parseSajuInputState(decoded.state);
      if (legacy) setLegacyShare(legacy);
    };
    void restore();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function share() {
    gaEvent('share_click', { test_id: 'saju' });
    if (!calculationRecord) return;
    const state: SajuInputState = { schemaVersion: 3, year, month, day, hour, minute, gender, birthRecord: calculationRecord };
    setShareFailed(false);
    try {
      const { url } = await createEncryptedResultPermalink(PERMALINK_TOOL_ID, state, { pageUrl: window.location.href });
      if (navigator.share) await navigator.share({ title: t.title, url });
      else {
        await navigator.clipboard.writeText(url);
        setShareCopied(true);
        setTimeout(() => setShareCopied(false), 2500);
      }
    } catch {
      setShareFailed(true);
    }
  }

  async function shareImage() {
    if (imageSharing || !result) return;
    setImageSharing(true);
    try {
      const { shareSajuCard } = await import('../../lib/saju-share-card');
      const toPillar = (p: { label: string; stem: number; branch: number }) => ({ label: p.label, stem: STEMS[p.stem], branch: BRANCHES[p.branch], animal: BRANCH_ANIMALS[locale][p.branch], element: ELEMENTS[STEM_ELEMENT[p.stem]][locale] });
      const known = result.pillars.map(toPillar);
      const hour = known[3] ?? { label: t.hourPillar, stem: null, branch: null, animal: '', element: locationCopy.unknownTime };
      await shareSajuCard({ locale, title: t.fourPillars, disclaimer: t.disclaimer, pillars: [known[0], known[1], known[2], hour], dominantElement: result.sortedElements[0] });
      gaEvent('share_click', { test_id: 'saju', share_surface: 'image' });
    } finally { setImageSharing(false); }
  }

  const resolution = useMemo(
    () => calculationRecord ? calculateBirthSaju(calculationRecord) : null,
    [calculationRecord],
  );
  const projection = useMemo(
    () => resolution ? projectSajuCalculator(resolution) : null,
    [resolution],
  );
  const result = useMemo(() => {
    if (!projection || projection.status !== 'resolved') return null;
    const p = projection.pillars;
    return {
      ...projection,
      pillars: [
        { key: 'year', label: t.yearPillar, ...p.year },
        { key: 'month', label: t.monthPillar, ...p.month },
        { key: 'day', label: t.dayPillar, ...p.day },
        ...(p.hour ? [{ key: 'hour', label: t.hourPillar, ...p.hour }] : []),
      ],
    };
  }, [projection, t.yearPillar, t.monthPillar, t.dayPillar, t.hourPillar]);

  // 용신과 항목별 분석은 네 기둥이 모두 있을 때만 제공한다. 시각 미상에
  // 정오 시주를 몰래 보충하면 표시(3주)와 해석(4주)이 서로 다른 결과가 된다.
  const analysis = useMemo(() => {
    if (!resolution || resolution.status !== 'resolved' || !resolution.standard.hour) return null;
    const saju: SajuResult = {
      birthDate: resolution.instant,
      year: resolution.standard.year,
      month: resolution.standard.month,
      day: resolution.standard.day,
      hour: resolution.standard.hour,
      dayMaster: resolution.standard.day.heavenlyStem,
      gender,
      isLunar: false,
    };
    return analyzeLifeCategories(saju);
  }, [resolution, gender]);

  const jeolgiBadge = useMemo(
    () => hour !== null && resolution?.status === 'resolved'
      ? resolveJeolgiBadgeAtInstant(resolution.instant, year)
      : null,
    [hour, resolution, year],
  );

  const daysInMonth = new Date(year, month, 0).getDate();

  async function copyElementSummary() {
    if (!result) return;
    const total = result.pillars.length * 2;
    const lines: string[] = [];
    lines.push(`[OIYO ${t.title} - ${reading.balanceTitle}]`);
    lines.push(`• ${reading.abundance}: ${ELEMENTS[result.sortedElements[0]][locale]}`);
    lines.push(`• ${reading.scarcity}: ${ELEMENTS[result.scarceElements[0]][locale]}`);
    lines.push(`• ${reading.missing}: ${result.missingElements.length > 0 ? result.missingElements.map((el) => ELEMENTS[el][locale]).join(', ') : reading.noMissing}`);
    lines.push('');
    lines.push(`${reading.balanceTitle}:`);
    for (const el of ELEMENT_ORDER) {
      const count = result.elementCount[el] || 0;
      const pct = Math.round((count / total) * 100);
      lines.push(`  ${ELEMENT_EMOJIS[el]} ${ELEMENTS[el][locale]}: ${count} (${pct}%)`);
    }
    const text = lines.join('\n');
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const area = document.createElement('textarea');
        area.value = text;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.left = '-9999px';
        document.body.appendChild(area);
        area.select();
        document.execCommand('copy');
        area.remove();
      }
      setElementSummaryCopied(true);
      setTimeout(() => setElementSummaryCopied(false), 2500);
      gaEvent('copy_click', { test_id: 'saju', surface: 'element_summary' });
    } catch {
      /* ignore */
    }
  }

  function handleCalc() {
    const clampedDay = Math.min(day, daysInMonth);
    if (day !== clampedDay) setDay(clampedDay);
    setLocationError('');
    const civilDate = `${String(year).padStart(4, '0')}-${String(month).padStart(2, '0')}-${String(clampedDay).padStart(2, '0')}`;
    const civilTime = hour === null ? null : `${String(hour).padStart(2, '0')}:${String(minute ?? 0).padStart(2, '0')}`;
    let record: BirthRecordV2;
    if (selectedCity) {
      const location = resolveBirthLocation({ civilDate, civilTime, longitude: selectedCity.lon, zoneId: selectedCity.zoneId });
      if (location.status !== 'resolved') {
        setLocationError(locationCopy.invalid);
        setDone(false);
        return;
      }
      record = createBirthRecord({ civilDate, civilTime, ...location.location });
    } else {
      try {
        record = updateBirthRecordFromParts(savedLocationRecord ?? sharedRecord ?? (ignoreProfileLocation ? null : resolveBirthRecord(profile)), {
          year, month, day: clampedDay, hour, minute,
        });
      } catch {
        setLocationError(locationCopy.invalid);
        setDone(false);
        return;
      }
    }
    if (calculateBirthSaju(record).status === 'needs-offset') {
      setLocationError(locationCopy.required);
      setDone(false);
      return;
    }
    setCalculationRecord(record);
    if (!restoredFromPermalink.current) saveBirthRecord(record);
    if (!restoredFromPermalink.current) setProfile({ gender });
    setDone(true);
    gaEvent('test_completed', { test_id: 'saju' });
    // Direct answer must land first in the viewport after calculate.
    requestAnimationFrame(() => {
      // 움직임을 줄여 달라면 미끄러지지 않고 바로 옮긴다.
      resultTopRef.current?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
    });
  }

  const PillarCard = ({ label, role, stemIdx, branchIdx }: { label: string; role: string; stemIdx: number; branchIdx: number }) => {
    const elem = STEM_ELEMENT[stemIdx];
    const c = ELEMENT_COLORS[elem];
    return (
      <div className={`rounded-xl border p-3 text-center ${c.bg} ${c.border}`}>
        <p className="text-xs font-semibold text-muted-foreground mb-2">{label}</p>
        <div className="text-2xl font-bold text-foreground mb-0.5">{STEMS[stemIdx]}</div>
        <div className="text-xs text-muted-foreground mb-1">{STEM_NAMES[locale][stemIdx]}</div>
        <div className="text-2xl font-bold text-foreground mb-0.5">{BRANCHES[branchIdx]}</div>
        <div className="text-xs text-muted-foreground mb-1">{BRANCH_EMOJIS[branchIdx]} {BRANCH_ANIMALS[locale][branchIdx]}</div>
        <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full ${c.text} bg-card bg-opacity-60`}>
          {ELEMENTS[elem][locale]}
        </span>
        <p className="mt-2 min-h-[2.25rem] text-[11px] leading-relaxed text-gray-600">{role}</p>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {legacyShare && !done && (
        <div role="alert" className="rounded-2xl border border-amber-300 bg-amber-50 p-4 text-amber-950">
          <p className="font-bold">{shareLabels.legacyTitle}</p>
          <p className="mt-1 text-sm leading-6">{shareLabels.legacyBody}</p>
          <Button className="mt-3" variant="outline" onClick={() => { restoreSharedState(legacyShare); setLegacyShare(null); }}>
            {shareLabels.legacyOpen}
          </Button>
        </div>
      )}
      {/* Input */}
      <Card className="overflow-hidden border-primary/20 bg-gradient-to-br from-card to-primary/[0.04] shadow-md">
        <CardHeader className="border-b border-primary/10 bg-primary/[0.03] text-center">
          <CardTitle>{t.title}</CardTitle>
          <CardDescription>{t.subtitle}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 pt-5">
        <BirthDateField
          id="saju-birth-date"
          locale={locale}
          label={t.birthDate}
          value={dateValue}
          onChange={handleDateChange}
          max={new Date().toISOString().slice(0, 10)}
        />

        <ProfileTimeField
          locale={locale}
          label={t.birthTime}
          value={timeValue}
          onChange={handleTimeChange}
          syncProfile={!restoredFromPermalink.current}
        />

        <CityField
          id="saju-calculator-city"
          locale={locale}
          value={cityId}
          selected={selectedCity}
          required={hour !== null}
          onChange={(id, city) => {
            setCityId(id);
            setSelectedCity(city);
            setSharedRecord(null);
            setSavedLocationRecord(null);
            setIgnoreProfileLocation(!city);
            setLocationError('');
            setDone(false);
          }}
        />
        {savedLocationRecord?.zoneId && !selectedCity && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-primary/20 bg-primary/[0.04] px-3 py-2 text-xs text-gray-700">
            <span>{locationCopy.saved}: <strong>{savedLocationRecord.zoneId}</strong></span>
            <button
              type="button"
              className="min-h-9 rounded-lg border border-primary/30 px-3 font-semibold text-primary"
              onClick={() => { setSavedLocationRecord(null); setSharedRecord(null); setIgnoreProfileLocation(true); setLocationError(''); setDone(false); }}
            >
              {locationCopy.clear}
            </button>
          </div>
        )}
        {locationError && <p role="alert" className="text-sm font-medium leading-6 text-rose-700">{locationError}</p>}

        <ProfileGenderField
          locale={locale}
          label={({ ko: '성별', en: 'Gender', ja: '性別', zh: '性别', fr: 'Sexe', es: 'Sexo' } as Record<Locale, string>)[locale]}
          value={gender}
          onChange={(g) => {
            if (g === 'male' || g === 'female') setGender(g);
            setDone(false);
          }}
        />

        <Button
          onClick={handleCalc}
          className="w-full"
          size="lg"
        >
          {t.calcBtn}
        </Button>
        </CardContent>
      </Card>

      {/* Results */}
      {done && result && (
        <>
          {/* Direct answer FIRST — sticky highlight, before orbit / pillars / 용신 */}
          <div
            ref={resultTopRef}
            className="sticky top-0 z-20 -mx-1 rounded-2xl border-2 border-primary/40 bg-gradient-to-br from-primary/[0.12] via-card to-card p-4 shadow-md backdrop-blur-sm supports-[backdrop-filter]:bg-card/95"
            role="status"
            aria-live="polite"
          >
            <div className="flex items-center gap-3">
              <ResultSymbol id="five-elements" variant={result.sortedElements[0]} fallback="☯️" className="h-16 w-16 shrink-0" />
              <h2 className="text-base font-bold text-foreground sm:text-lg">{reading.quickAnswerTitle}</h2>
            </div>
            <p className="mt-1 text-sm font-medium leading-relaxed text-gray-800 sm:text-base">
              {reading.quickAnswerBody.replace('%s', ELEMENTS[result.sortedElements[0]][locale])}
            </p>
            {jeolgiBadge && (
              <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] leading-5 text-gray-600 sm:text-xs">
                <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 font-semibold text-emerald-900">
                  {reading.jeolgiBadgeLabel}
                  {': '}
                  {jeolgiBadge.status === 'unavailable'
                    ? reading.jeolgiUnavailable
                    : (JEOLGI_LABELS[locale]?.[jeolgiBadge.nameKo] ?? jeolgiBadge.nameKo)}
                </span>
                {jeolgiBadge.status === 'ok' && jeolgiBadge.onsetDate && (
                  <span className="text-muted-foreground">
                    {reading.jeolgiOnsetLabel} {jeolgiBadge.onsetDate}
                    {jeolgiBadge.onsetKst ? ` ${jeolgiBadge.onsetKst}` : ''}
                  </span>
                )}
                {jeolgiBadge.status === 'ok' && (
                  <span className="text-gray-600">
                    · {jeolgiBadge.source === 'kasi' ? reading.jeolgiSourceKasi : reading.jeolgiSourceLocal}
                  </span>
                )}
              </div>
            )}
            <a
              href={`/${locale}/fortune/monthly/`}
              className="mt-3 inline-flex items-center justify-center rounded-xl bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground hover:bg-primary-strong"
            >
              {reading.monthlyCta}
            </a>
          </div>

          <FiveElementsOrbit
            locale={locale}
            elementCount={result.elementCount}
            dominantElement={result.sortedElements[0]}
            missingElements={result.missingElements}
          />

          <SajuElementCube3D
            locale={locale}
            elementCount={result.elementCount}
            dominantElement={result.sortedElements[0]}
            missingElements={result.missingElements}
            dayMaster={result.pillars[2] ? ['갑(木)', '을(木)', '병(火)', '정(火)', '무(土)', '기(土)', '경(金)', '신(金)', '임(水)', '계(水)'][result.pillars[2].stem] : '목(木)'}
          />

          {/* Four Pillars */}
          <div>
            <h2 className="text-sm font-bold text-primary mb-3">{t.fourPillars}</h2>
            {/* 2026-09-01: 연·월주 산식이 역법 기준에서 절기 기준으로 바뀌었다.
                월주는 사실상 모든 출생에서 값이 달라지므로, 예전 결과를 저장·공유한
                사람이 어긋난 값을 보게 된다. 조용히 바꾸지 않는다. */}
            <p className="mb-3 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-[11px] leading-5 text-amber-900">
              {t.methodNote}
            </p>
            <div className={`grid gap-3 ${result.pillars.length === 4 ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-3'}`}>
              {result.pillars.map(p => (
                <PillarCard key={p.label} label={p.label} role={roles[p.key] ?? ''} stemIdx={p.stem} branchIdx={p.branch} />
              ))}
            </div>
          </div>

          {/* 용신/기신 — 이로운/해로운 기운 */}
          {analysis ? (
            <>
              <YongsinSection locale={locale} analysis={analysis} hourKnown />
              {/* 항목별 분석 — 재물/진로/연애/건강 */}
              <LifeCategoriesSection locale={locale} analysis={analysis} />
            </>
          ) : (
            <p className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
              {locationCopy.timeNeeded}
            </p>
          )}

          {/* Reading map */}
          <div className="bg-card rounded-2xl border border-border p-4">
            <div className="mb-4">
              <h2 className="text-sm font-semibold text-gray-800">{reading.readingMap}</h2>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{reading.readingMapDesc}</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {reading.readSteps.map((step, index) => (
                <div key={step} className="rounded-xl border border-gray-100 bg-card p-3">
                  <p className="mb-1 text-[11px] font-bold text-green-600">0{index + 1}</p>
                  <p className="text-xs leading-relaxed text-gray-700">{step}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Element balance */}
          <div className="bg-card rounded-2xl border border-border p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-semibold text-gray-700">{reading.balanceTitle}</h2>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={copyElementSummary}
                aria-label={reading.copySummary}
              >
                <span>{elementSummaryCopied ? '✓' : '📋'}</span>
                <span>{elementSummaryCopied ? reading.copiedSummary : reading.copySummary}</span>
              </Button>
            </div>
            <div className="space-y-2">
              {ELEMENT_ORDER.map(el => {
                const c = ELEMENT_COLORS[el];
                const count = result.elementCount[el] || 0;
                const total = result.pillars.length * 2;
                const pct = Math.round((count / total) * 100);
                return (
                  <div key={el} className="flex items-center gap-2">
                    <span className="w-5 text-sm">{ELEMENT_EMOJIS[el]}</span>
                    <span className={`text-xs font-medium w-16 ${c.text}`}>{ELEMENTS[el][locale]}</span>
                    <div className="flex-1 h-2 bg-surface-subtle rounded-full">
                      <div className={`h-2 rounded-full ${ELEMENT_BAR_COLORS[el]}`} style={{ width: `${pct}%` }} />
                    </div>
                    <span className="text-xs text-muted-foreground w-8 text-right">{count}</span>
                  </div>
                );
              })}
            </div>
            <div className="mt-4 grid gap-2 sm:grid-cols-3">
              <div className="rounded-xl border border-gray-100 bg-card p-3">
                <p className="text-[11px] font-semibold text-muted-foreground">{reading.abundance}</p>
                <p className="mt-1 text-sm font-bold text-gray-800">{ELEMENTS[result.sortedElements[0]][locale]}</p>
              </div>
              <div className="rounded-xl border border-gray-100 bg-card p-3">
                <p className="text-[11px] font-semibold text-muted-foreground">{reading.scarcity}</p>
                <p className="mt-1 text-sm font-bold text-gray-800">{ELEMENTS[result.scarceElements[0]][locale]}</p>
              </div>
              <div className="rounded-xl border border-gray-100 bg-card p-3">
                <p className="text-[11px] font-semibold text-muted-foreground">{reading.missing}</p>
                <p className="mt-1 text-sm font-bold text-gray-800">
                  {result.missingElements.length > 0
                    ? result.missingElements.map(el => ELEMENTS[el][locale]).join(', ')
                    : reading.noMissing}
                </p>
              </div>
            </div>
          </div>

          {/* 2026-12-10 비어 있는 오행 재미 카드 + AI 매운맛 프롬프트 복사 (lib/saju-element-fun.ts) */}
          <SajuFunCards
            locale={locale}
            missingElements={result.missingElements}
            scarceElements={result.scarceElements}
            elementCounts={result.elementCount}
            elementLabels={{ Wood: ELEMENTS.Wood[locale], Fire: ELEMENTS.Fire[locale], Earth: ELEMENTS.Earth[locale], Metal: ELEMENTS.Metal[locale], Water: ELEMENTS.Water[locale] }}
            pillars={result.pillars.map((p) => ({ label: p.label, ganzhi: `${STEMS[p.stem]}${BRANCHES[p.branch]}` }))}
            hourKnown={result.pillars.length >= 4}
          />

          {/* Element relations */}
          {(() => {
            const strong = result.sortedElements[0];
            const support = GENERATES[strong];
            const regulate = CONTROLS[strong];
            const supportColor = ELEMENT_COLORS[support];
            const regulateColor = ELEMENT_COLORS[regulate];
            return (
              <div className="bg-card rounded-2xl border border-border p-4">
                <div className="mb-4">
                  <h2 className="text-sm font-semibold text-gray-800">{reading.relationTitle}</h2>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{reading.relationDesc}</p>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className={`rounded-xl border p-4 ${supportColor.bg} ${supportColor.border}`}>
                    <p className="text-[11px] font-semibold text-muted-foreground">{reading.generates}</p>
                    <div className="mt-2 flex items-center justify-between gap-3">
                      <span className="text-sm font-bold text-gray-800">{ELEMENTS[strong][locale]}</span>
                      <span className="text-xs text-gray-600">→</span>
                      <span className={`text-sm font-bold ${supportColor.text}`}>{ELEMENTS[support][locale]}</span>
                    </div>
                  </div>
                  <div className={`rounded-xl border p-4 ${regulateColor.bg} ${regulateColor.border}`}>
                    <p className="text-[11px] font-semibold text-muted-foreground">{reading.controls}</p>
                    <div className="mt-2 flex items-center justify-between gap-3">
                      <span className="text-sm font-bold text-gray-800">{ELEMENTS[strong][locale]}</span>
                      <span className="text-xs text-gray-600">↘</span>
                      <span className={`text-sm font-bold ${regulateColor.text}`}>{ELEMENTS[regulate][locale]}</span>
                    </div>
                  </div>
                </div>
                <div className="mt-4 rounded-xl border border-gray-100 bg-card p-4">
                  <p className="text-xs font-semibold text-gray-700">{reading.balanceQuestions}</p>
                  <ul className="mt-2 space-y-1">
                    {reading.balanceQuestionItems.map((item) => (
                      <li key={item} className="flex gap-2 text-xs leading-relaxed text-gray-600">
                        <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-green-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })()}

          {/* Dominant element profile */}
          {(() => {
            const el = result.dominantElement;
            const c = ELEMENT_COLORS[el];
            const traits = ELEMENT_TRAITS[el][locale];
            const lucky = LUCKY[el][locale];
            return (
              <div className={`rounded-2xl border p-5 ${c.bg} ${c.border}`}>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl">{ELEMENT_EMOJIS[el]}</span>
                  <div>
                    <h2 className={`font-bold text-lg ${c.text}`}>{ELEMENTS[el][locale]}</h2>
                    <p className="text-xs text-muted-foreground">{t.dominantElement}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-xs font-semibold text-gray-600 mb-1">✅ {t.strengths}</p>
                    <ul className="space-y-0.5">
                      {traits.strengths.map((s, i) => (
                        <li key={i} className="text-sm text-gray-700 flex gap-1">
                          <span className="text-gray-600">·</span>{s}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-600 mb-1">⚠️ {t.weaknesses}</p>
                    <ul className="space-y-0.5">
                      {traits.weaknesses.map((w, i) => (
                        <li key={i} className="text-sm text-gray-700 flex gap-1">
                          <span className="text-gray-600">·</span>{w}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mb-3">
                  <p className="text-xs font-semibold text-gray-600 mb-0.5">💼 {t.career}</p>
                  <p className="text-sm text-gray-700">{traits.career}</p>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label: t.luckyColors, value: lucky.colors, icon: '🎨' },
                    { label: t.luckyNumbers, value: lucky.numbers, icon: '🔢' },
                    { label: t.luckyDirections, value: lucky.directions, icon: '🧭' },
                  ].map(item => (
                    <div key={item.label} className="bg-card bg-opacity-60 rounded-lg p-2 text-center">
                      <p className="text-base mb-0.5">{item.icon}</p>
                      <p className="text-[10px] text-muted-foreground mb-0.5">{item.label}</p>
                      <p className="text-xs font-semibold text-gray-800">{item.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })()}

          <div className="rounded-2xl border border-border bg-surface-subtle p-4">
            <h2 className="text-sm font-semibold text-green-800">{reading.profileChanges}</h2>
            <p className="mt-2 text-xs leading-relaxed text-green-900/75">{reading.profileChangesDesc}</p>
          </div>

          {SIWC_ON && projection?.status === 'resolved' && (
            <Suspense fallback={null}>
              <ChatGptInterpretation locale={locale} pillars={projection.pillars} />
            </Suspense>
          )}

          <Card className="border-primary/20 bg-primary/[0.04] shadow-sm">
            <CardHeader className="pb-3 text-center">
              <CardTitle className="text-base">{shareLabels.actions}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button onClick={shareImage} disabled={imageSharing} className="w-full">
                {imageSharing ? shareLabels.imageSharing : `🖼️ ${shareLabels.imageShare}`}
              </Button>
              <p className="text-center text-xs text-muted-foreground">{shareLabels.imagePrivacy}</p>
              <Button onClick={share} variant="outline" className="w-full border-primary/30 text-primary">
                {shareCopied ? `✅ ${shareLabels.shareCopied}` : `🔗 ${shareLabels.share}`}
              </Button>
              <p className="text-center text-xs text-amber-700">{shareLabels.privacyNote}</p>
              {shareFailed && <p role="alert" className="text-center text-xs text-red-700">{shareLabels.shareFailed}</p>}
            </CardContent>
            <CardFooter>
              <Button onClick={() => setDone(false)} variant="secondary" className="w-full">
                {t.resetBtn}
              </Button>
            </CardFooter>
          </Card>
        </>
      )}
    </div>
  );
}
