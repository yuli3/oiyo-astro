import { useEffect, useState } from 'react'
import ShareResultButton from '../shared/ShareResultButton'
import FunTypeCards from '../shared/FunTypeCards'
import { MBTI_FUN, funSystemName, pickFunCard } from '../../lib/fun-type-cards'
import ResultNextSteps from '../shared/ResultNextSteps'
import CopyResultLink from '../shared/CopyResultLink';
import { readResultCode, writeResultCode, clearResultCode } from '../../lib/result-url';
import { recordTestResult } from '@/lib/user/test-results';
import { gaEvent } from '@/lib/analytics/ga-event';
import {
  buildMbtiResult,
  mbtiPreferenceScores,
  mbtiTypeFromResponses,
  recordAssessmentResult,
} from '@/assessments';
import { interpretMBTIDeep } from '@/lib/engines/interpretation/engines/mbti-deep';
import { MBTI_DEEP_DATA } from '@/lib/engines/interpretation/shards/mbti-deep-shards';
import { Questionnaire } from '@/components/ui/questionnaire';
import ResultSymbol, { resultSymbolSrc } from '../shared/ResultSymbol';
import { PairArrivedNote, PairResultPanel } from '../shared/PairResult';
import MbtiPairCompare from './pair/MbtiPairCompare';
import { isMbtiCode } from '@/lib/pair-result';

export type SupportedLang = 'ko' | 'en' | 'ja' | 'zh' | 'fr' | 'es'
type DimKey = 'EI' | 'SN' | 'TF' | 'JP'
type DimValue = 'E' | 'I' | 'S' | 'N' | 'T' | 'F' | 'J' | 'P'
type MbtiType =
  'INTJ' | 'INTP' | 'ENTJ' | 'ENTP' |
  'INFJ' | 'INFP' | 'ENFJ' | 'ENFP' |
  'ISTJ' | 'ISFJ' | 'ESTJ' | 'ESFJ' |
  'ISTP' | 'ISFP' | 'ESTP' | 'ESFP'

export interface Question {
  id: string
  dim: DimKey
  text: string
  a: { text: string; value: DimValue }
  b: { text: string; value: DimValue }
}

interface Labels {
  title: string
  subtitle: string
  resultLabel: string
  progress: (answered: number, total: number) => string
  viewResult: string
  retake: string
  note: string
  deepTitle: string
  strengthsTitle: string
  challengesTitle: string
  cognitiveStackTitle: string
  growthTitle: string
  lifeTitle: string
  functionRole: { dominant: string; auxiliary: string; tertiary: string; inferior: string }
}

const COGNITIVE_STACK_BY_TYPE: Record<MbtiType, [string, string, string, string]> = {
  ISTJ: ['Si', 'Te', 'Fi', 'Ne'], ISFJ: ['Si', 'Fe', 'Ti', 'Ne'],
  INFJ: ['Ni', 'Fe', 'Ti', 'Se'], INTJ: ['Ni', 'Te', 'Fi', 'Se'],
  ISTP: ['Ti', 'Se', 'Ni', 'Fe'], ISFP: ['Fi', 'Se', 'Ni', 'Te'],
  INFP: ['Fi', 'Ne', 'Si', 'Te'], INTP: ['Ti', 'Ne', 'Si', 'Fe'],
  ESTP: ['Se', 'Ti', 'Fe', 'Ni'], ESFP: ['Se', 'Fi', 'Te', 'Ni'],
  ENFP: ['Ne', 'Fi', 'Te', 'Si'], ENTP: ['Ne', 'Ti', 'Fe', 'Si'],
  ESTJ: ['Te', 'Si', 'Ne', 'Fi'], ESFJ: ['Fe', 'Si', 'Ne', 'Ti'],
  ENFJ: ['Fe', 'Ni', 'Se', 'Ti'], ENTJ: ['Te', 'Ni', 'Se', 'Fi'],
}

const FALLBACK_LANG: SupportedLang = 'en'

function lang(locale?: string): SupportedLang {
  return (['ko', 'en', 'ja', 'zh', 'fr', 'es'] as const).includes(locale as SupportedLang)
    ? (locale as SupportedLang)
    : FALLBACK_LANG
}

function sl(value: Partial<Record<SupportedLang, string>>, locale: SupportedLang): string {
  return value[locale] ?? value.en ?? value.ko ?? ''
}

const LABELS: Record<SupportedLang, Labels> = {
  ko: {
    title: 'MBTI 성격 테스트',
    subtitle: '16개의 질문으로 나의 네 가지 성격 선호를 확인하세요.',
    resultLabel: '나의 MBTI 유형',
    progress: (answered, total) => `${answered} / ${total} 완료`,
    viewResult: '결과 보기',
    retake: '다시 하기',
    note: '이 테스트는 자기이해를 위한 간단한 성향 도구이며 전문 심리검사를 대체하지 않아요.',
    deepTitle: '더 깊은 해석',
    strengthsTitle: '강점',
    challengesTitle: '성장 과제',
    cognitiveStackTitle: '인지기능 스택',
    growthTitle: '성장 경로',
    lifeTitle: '삶에 미치는 영향',
    functionRole: { dominant: '주기능', auxiliary: '부기능', tertiary: '3차기능', inferior: '열등기능' },
  },
  en: {
    title: 'MBTI Personality Test',
    subtitle: 'Answer 16 questions to map your four personality preferences.',
    resultLabel: 'Your MBTI Type',
    progress: (answered, total) => `${answered} / ${total} answered`,
    viewResult: 'View Result',
    retake: 'Retake',
    note: 'This is a lightweight self-reflection tool and does not replace a professional psychological assessment.',
    deepTitle: 'Deeper Interpretation',
    strengthsTitle: 'Strengths',
    challengesTitle: 'Growth Challenges',
    cognitiveStackTitle: 'Cognitive Function Stack',
    growthTitle: 'Growth Path',
    lifeTitle: 'Life Implications',
    functionRole: { dominant: 'Dominant', auxiliary: 'Auxiliary', tertiary: 'Tertiary', inferior: 'Inferior' },
  },
  ja: {
    title: 'MBTI 性格テスト',
    subtitle: '16の質問で4つの性格傾向を確認しましょう。',
    resultLabel: 'あなたのMBTIタイプ',
    progress: (answered, total) => `${answered} / ${total} 完了`,
    viewResult: '結果を見る',
    retake: 'もう一度',
    note: 'このテストは自己理解のための簡易ツールであり、専門的な心理検査の代替ではありません。',
    deepTitle: 'より深い解釈',
    strengthsTitle: '強み',
    challengesTitle: '成長課題',
    cognitiveStackTitle: '認知機能スタック',
    growthTitle: '成長への道',
    lifeTitle: '人生への影響',
    functionRole: { dominant: '主機能', auxiliary: '補助機能', tertiary: '第三機能', inferior: '劣等機能' },
  },
  zh: {
    title: 'MBTI 性格测试',
    subtitle: '通过16个问题了解你的四项性格偏好。',
    resultLabel: '你的MBTI类型',
    progress: (answered, total) => `已完成 ${answered} / ${total}`,
    viewResult: '查看结果',
    retake: '重新测试',
    note: '本测试是用于自我理解的简易工具，不能替代专业心理评估。',
    deepTitle: '更深层的解读',
    strengthsTitle: '优势',
    challengesTitle: '成长课题',
    cognitiveStackTitle: '认知功能栈',
    growthTitle: '成长路径',
    lifeTitle: '对人生的影响',
    functionRole: { dominant: '主导功能', auxiliary: '辅助功能', tertiary: '第三功能', inferior: '劣势功能' },
  },
  fr: {
    title: 'Test de Personnalité MBTI',
    subtitle: 'Répondez à 16 questions pour situer vos quatre préférences.',
    resultLabel: 'Votre type MBTI',
    progress: (answered, total) => `${answered} / ${total} réponses`,
    viewResult: 'Voir le résultat',
    retake: 'Recommencer',
    note: 'Ce test est un outil léger de réflexion personnelle et ne remplace pas une évaluation psychologique professionnelle.',
    deepTitle: 'Interprétation approfondie',
    strengthsTitle: 'Forces',
    challengesTitle: 'Défis de croissance',
    cognitiveStackTitle: 'Pile de fonctions cognitives',
    growthTitle: 'Voie de croissance',
    lifeTitle: 'Implications pour la vie',
    functionRole: { dominant: 'Dominante', auxiliary: 'Auxiliaire', tertiary: 'Tertiaire', inferior: 'Inférieure' },
  },
  es: {
    title: 'Test de Personalidad MBTI',
    subtitle: 'Responde 16 preguntas para mapear tus cuatro preferencias.',
    resultLabel: 'Tu tipo MBTI',
    progress: (answered, total) => `${answered} / ${total} respondidas`,
    viewResult: 'Ver resultado',
    retake: 'Repetir',
    note: 'Este test es una herramienta ligera de autoconocimiento y no reemplaza una evaluación psicológica profesional.',
    deepTitle: 'Interpretación más profunda',
    strengthsTitle: 'Fortalezas',
    challengesTitle: 'Desafíos de crecimiento',
    cognitiveStackTitle: 'Pila de funciones cognitivas',
    growthTitle: 'Camino de crecimiento',
    lifeTitle: 'Implicaciones para la vida',
    functionRole: { dominant: 'Dominante', auxiliary: 'Auxiliar', tertiary: 'Terciaria', inferior: 'Inferior' },
  },
}

const STRENGTH_WORDS: Record<SupportedLang, [string, string, string]> = {
  ko: ['뚜렷한 편', '약간 기움', '거의 반반'],
  en: ['Clear lean', 'Slight lean', 'Near the middle'],
  ja: ['はっきり', 'やや傾く', 'ほぼ半々'],
  zh: ['倾向明显', '略有倾向', '接近一半'],
  fr: ['Nette', 'Légère', 'Presque à égalité'],
  es: ['Clara', 'Ligera', 'Casi a la mitad'],
}

export function preferenceStrength(firstPoleShare: number, lang: SupportedLang): string {
  const lean = Math.abs(firstPoleShare - 50)
  const words = STRENGTH_WORDS[lang] ?? STRENGTH_WORDS.en
  return lean >= 25 ? words[0] : lean >= 10 ? words[1] : words[2]
}

const PRIMARY_GUIDE_LABEL: Record<SupportedLang, (type: MbtiType) => string> = {
  ko: (type) => `${type} 유형 상세 해설 보기`,
  en: (type) => `Read the full ${type} guide`,
  ja: (type) => `${type}タイプの詳しい解説を見る`,
  zh: (type) => `查看 ${type} 类型详细解析`,
  fr: (type) => `Lire le guide complet du type ${type}`,
  es: (type) => `Leer la guía completa del tipo ${type}`,
}

export const QUESTIONS: Record<SupportedLang, Question[]> = {
  ko: [
    { id: 'q1', dim: 'EI', text: '에너지가 떨어졌을 때 나는 보통...', a: { text: '사람들과 만나 이야기하며 회복한다', value: 'E' }, b: { text: '혼자 조용히 쉬며 회복한다', value: 'I' } },
    { id: 'q2', dim: 'SN', text: '새로운 정보를 볼 때 먼저 끌리는 것은?', a: { text: '구체적인 사실과 실제 사례', value: 'S' }, b: { text: '패턴, 의미, 가능성', value: 'N' } },
    { id: 'q3', dim: 'TF', text: '중요한 결정을 내릴 때 더 신뢰하는 기준은?', a: { text: '논리와 일관성', value: 'T' }, b: { text: '가치와 사람에게 미칠 영향', value: 'F' } },
    { id: 'q4', dim: 'JP', text: '일정과 계획에 대한 나의 감각은?', a: { text: '미리 정리해두면 마음이 편하다', value: 'J' }, b: { text: '상황에 맞춰 바꿀 여지가 있어야 편하다', value: 'P' } },
    { id: 'q5', dim: 'EI', text: '모임에서 나는 주로...', a: { text: '여러 사람과 폭넓게 대화한다', value: 'E' }, b: { text: '소수와 깊게 대화한다', value: 'I' } },
    { id: 'q6', dim: 'SN', text: '문제를 해결할 때 선호하는 출발점은?', a: { text: '이미 검증된 방법과 절차', value: 'S' }, b: { text: '새로운 가설과 큰 그림', value: 'N' } },
    { id: 'q7', dim: 'TF', text: '갈등 상황에서 내가 먼저 찾는 것은?', a: { text: '공정하고 객관적인 해결책', value: 'T' }, b: { text: '관계의 회복과 정서적 균형', value: 'F' } },
    { id: 'q8', dim: 'JP', text: '여행을 준비할 때 나는...', a: { text: '동선과 예약을 미리 정한다', value: 'J' }, b: { text: '핵심만 정하고 즉흥을 즐긴다', value: 'P' } },
    { id: 'q9', dim: 'EI', text: '아이디어를 정리할 때 더 자연스러운 방식은?', a: { text: '말하면서 생각이 선명해진다', value: 'E' }, b: { text: '생각한 뒤 말해야 선명하다', value: 'I' } },
    { id: 'q10', dim: 'SN', text: '설명을 들을 때 더 좋은 방식은?', a: { text: '단계별 예시와 세부사항', value: 'S' }, b: { text: '원리와 전체 구조', value: 'N' } },
    { id: 'q11', dim: 'TF', text: '피드백을 줄 때 내가 더 신경 쓰는 것은?', a: { text: '정확하고 솔직한 개선점', value: 'T' }, b: { text: '받는 사람이 감당할 수 있는 표현', value: 'F' } },
    { id: 'q12', dim: 'JP', text: '마감이 다가오면 나는...', a: { text: '미리 끝내고 수정한다', value: 'J' }, b: { text: '막판 집중력으로 처리한다', value: 'P' } },
    { id: 'q13', dim: 'EI', text: '긴 하루 뒤 더 끌리는 선택은?', a: { text: '가벼운 만남이나 대화', value: 'E' }, b: { text: '나만의 공간과 침묵', value: 'I' } },
    { id: 'q14', dim: 'SN', text: '나는 보통...', a: { text: '현재 가능한 것에 집중한다', value: 'S' }, b: { text: '앞으로 가능해질 것에 집중한다', value: 'N' } },
    { id: 'q15', dim: 'TF', text: '좋은 판단이란?', a: { text: '감정보다 기준이 흔들리지 않는 것', value: 'T' }, b: { text: '상황과 사람의 맥락을 살피는 것', value: 'F' } },
    { id: 'q16', dim: 'JP', text: '선택지를 대하는 나의 방식은?', a: { text: '빨리 결정하고 실행한다', value: 'J' }, b: { text: '가능성을 더 열어둔다', value: 'P' } },
  ],
  en: [
    { id: 'q1', dim: 'EI', text: 'When your energy is low, you usually...', a: { text: 'Recharge by talking with people', value: 'E' }, b: { text: 'Recharge through quiet time alone', value: 'I' } },
    { id: 'q2', dim: 'SN', text: 'When you meet new information, what grabs you first?', a: { text: 'Concrete facts and real examples', value: 'S' }, b: { text: 'Patterns, meanings, and possibilities', value: 'N' } },
    { id: 'q3', dim: 'TF', text: 'For important decisions, you trust...', a: { text: 'Logic and consistency', value: 'T' }, b: { text: 'Values and impact on people', value: 'F' } },
    { id: 'q4', dim: 'JP', text: 'Your natural feel for plans is...', a: { text: 'Clear structure helps me relax', value: 'J' }, b: { text: 'Room to adapt helps me relax', value: 'P' } },
    { id: 'q5', dim: 'EI', text: 'At gatherings, you tend to...', a: { text: 'Talk broadly with many people', value: 'E' }, b: { text: 'Talk deeply with a few people', value: 'I' } },
    { id: 'q6', dim: 'SN', text: 'When solving problems, you prefer starting from...', a: { text: 'Proven methods and procedures', value: 'S' }, b: { text: 'New hypotheses and the big picture', value: 'N' } },
    { id: 'q7', dim: 'TF', text: 'In conflict, you first look for...', a: { text: 'A fair and objective solution', value: 'T' }, b: { text: 'Relational repair and emotional balance', value: 'F' } },
    { id: 'q8', dim: 'JP', text: 'When planning travel, you...', a: { text: 'Set the route and bookings early', value: 'J' }, b: { text: 'Keep the essentials and improvise', value: 'P' } },
    { id: 'q9', dim: 'EI', text: 'Your ideas become clearer when...', a: { text: 'You talk them through', value: 'E' }, b: { text: 'You think before speaking', value: 'I' } },
    { id: 'q10', dim: 'SN', text: 'A helpful explanation gives you...', a: { text: 'Step-by-step examples and details', value: 'S' }, b: { text: 'Principles and overall structure', value: 'N' } },
    { id: 'q11', dim: 'TF', text: 'When giving feedback, you focus more on...', a: { text: 'Accurate, honest improvement points', value: 'T' }, b: { text: 'Words the person can receive well', value: 'F' } },
    { id: 'q12', dim: 'JP', text: 'As a deadline approaches, you...', a: { text: 'Finish early and revise', value: 'J' }, b: { text: 'Use last-minute focus', value: 'P' } },
    { id: 'q13', dim: 'EI', text: 'After a long day, you are more drawn to...', a: { text: 'A light hangout or conversation', value: 'E' }, b: { text: 'Your own space and silence', value: 'I' } },
    { id: 'q14', dim: 'SN', text: 'You usually focus on...', a: { text: 'What is practical now', value: 'S' }, b: { text: 'What could become possible', value: 'N' } },
    { id: 'q15', dim: 'TF', text: 'Good judgment means...', a: { text: 'Keeping standards steady beyond emotion', value: 'T' }, b: { text: 'Reading the context and people involved', value: 'F' } },
    { id: 'q16', dim: 'JP', text: 'With options, you prefer to...', a: { text: 'Decide and move quickly', value: 'J' }, b: { text: 'Keep possibilities open longer', value: 'P' } },
  ],
  ja: [],
  zh: [],
  fr: [],
  es: [],
}

QUESTIONS.ja = QUESTIONS.en
QUESTIONS.zh = QUESTIONS.en
QUESTIONS.fr = QUESTIONS.en
QUESTIONS.es = QUESTIONS.en

/** 유형 별칭 — ko/en 은 TYPE_PROFILES 에 있고, 나머지 언어는 여기서 채운다. */
const TYPE_NICKNAMES: Record<MbtiType, { ja: string; zh: string; fr: string; es: string }> = {
  INTJ: { ja: '建築家', zh: '建筑师', fr: 'Architecte', es: 'Arquitecto' },
  INTP: { ja: '論理学者', zh: '逻辑学家', fr: 'Logicien', es: 'Lógico' },
  ENTJ: { ja: '指揮官', zh: '指挥官', fr: 'Commandant', es: 'Comandante' },
  ENTP: { ja: '討論者', zh: '辩论家', fr: 'Innovateur', es: 'Innovador' },
  INFJ: { ja: '提唱者', zh: '提倡者', fr: 'Avocat', es: 'Abogado' },
  INFP: { ja: '仲介者', zh: '调停者', fr: 'Médiateur', es: 'Mediador' },
  ENFJ: { ja: '主人公', zh: '主人公', fr: 'Protagoniste', es: 'Protagonista' },
  ENFP: { ja: '運動家', zh: '竞选者', fr: 'Inspirateur', es: 'Activista' },
  ISTJ: { ja: '管理者', zh: '物流师', fr: 'Logisticien', es: 'Logista' },
  ISFJ: { ja: '擁護者', zh: '守卫者', fr: 'Défenseur', es: 'Defensor' },
  ESTJ: { ja: '幹部', zh: '总经理', fr: 'Directeur', es: 'Ejecutivo' },
  ESFJ: { ja: '領事', zh: '执政官', fr: 'Consul', es: 'Cónsul' },
  ISTP: { ja: '巨匠', zh: '鉴赏家', fr: 'Virtuose', es: 'Virtuoso' },
  ISFP: { ja: '冒険家', zh: '探险家', fr: 'Aventurier', es: 'Aventurero' },
  ESTP: { ja: '起業家', zh: '企业家', fr: 'Entrepreneur', es: 'Emprendedor' },
  ESFP: { ja: 'エンターテイナー', zh: '表演者', fr: 'Amuseur', es: 'Animador' },
}

export const TYPE_PROFILES: Record<MbtiType, { emoji: string; en: string; ko: string; desc: Record<SupportedLang, string> }> = {
  INTJ: { emoji: '🏛️', en: 'Architect', ko: '전략가', desc: { ko: '독립적이고 장기적 관점이 강한 전략형입니다. 복잡한 구조를 읽고 체계적인 해법을 만드는 데 강합니다.', en: 'Independent, strategic, and long-range in perspective. You are strong at reading complex systems and building structured solutions.', ja: '独立心が強く、長期的な視点を持つ戦略型です。複雑な構造を読み、体系的な解決策を作ることが得意です。', zh: '独立、战略性强，擅长理解复杂系统并设计结构化方案。', fr: 'Indépendant et stratégique, vous excellez à lire des systèmes complexes et à construire des solutions structurées.', es: 'Independiente y estratégico, destacas al leer sistemas complejos y crear soluciones estructuradas.' } },
  INTP: { emoji: '🔬', en: 'Logician', ko: '논리술사', desc: { ko: '호기심이 많고 분석적인 탐구형입니다. 아이디어의 원리와 모순을 깊게 파고드는 편입니다.', en: 'Curious and analytical. You like to explore principles, inconsistencies, and abstract ideas deeply.', ja: '好奇心が強く分析的な探究型です。原理や矛盾、抽象的なアイデアを深く掘り下げます。', zh: '好奇且善于分析，喜欢深入探索原则、矛盾和抽象想法。', fr: 'Curieux et analytique, vous aimez explorer les principes, les incohérences et les idées abstraites.', es: 'Curioso y analítico, disfrutas explorar principios, contradicciones e ideas abstractas.' } },
  ENTJ: { emoji: '⚡', en: 'Commander', ko: '지휘관', desc: { ko: '목표 지향적이고 추진력이 강한 리더형입니다. 구조를 만들고 사람과 자원을 움직이는 데 능합니다.', en: 'Goal-oriented and forceful. You are skilled at creating structure and moving people and resources toward outcomes.', ja: '目標志向で推進力のあるリーダー型です。構造を作り、人や資源を成果へ動かすことが得意です。', zh: '目标导向、行动力强，擅长建立结构并推动人与资源达成结果。', fr: 'Orienté objectif, vous savez créer une structure et mobiliser personnes et ressources.', es: 'Orientado a objetivos, sabes crear estructura y movilizar personas y recursos.' } },
  ENTP: { emoji: '🎭', en: 'Debater', ko: '발명가', desc: { ko: '아이디어와 토론을 즐기는 실험형입니다. 기존 관점을 뒤집고 새 가능성을 찾는 데 활력이 납니다.', en: 'Inventive and debate-friendly. You get energy from challenging assumptions and spotting new possibilities.', ja: 'アイデアと議論を楽しむ実験型です。前提を問い直し、新しい可能性を見つけます。', zh: '富有创意、喜欢辩论，善于挑战假设并发现新可能。', fr: 'Inventif et amateur de débat, vous aimez défier les hypothèses et repérer de nouvelles possibilités.', es: 'Inventivo y debatidor, disfrutas desafiar supuestos y detectar nuevas posibilidades.' } },
  INFJ: { emoji: '🌿', en: 'Advocate', ko: '옹호자', desc: { ko: '깊은 통찰과 공감이 강한 비전형입니다. 의미 있는 변화와 조용한 영향력을 추구합니다.', en: 'Insightful and empathic. You seek meaningful change and often influence others in a quiet, focused way.', ja: '洞察力と共感力の強いビジョン型です。意味ある変化と静かな影響力を求めます。', zh: '富有洞察和共情，追求有意义的改变，并以安静专注的方式影响他人。', fr: 'Perspicace et empathique, vous recherchez un changement significatif et une influence calme.', es: 'Perspicaz y empático, buscas cambios significativos e influencia tranquila.' } },
  INFP: { emoji: '🌸', en: 'Mediator', ko: '중재자', desc: { ko: '가치와 진정성을 중시하는 이상형입니다. 자신의 의미 체계에 맞는 선택을 오래 고민합니다.', en: 'Idealistic and values-led. You care about authenticity and choices that fit your inner meaning system.', ja: '価値観と本物らしさを大切にする理想型です。内なる意味に合う選択を重視します。', zh: '理想主义且重视价值，关心真实感和符合内在意义的选择。', fr: 'Idéaliste et guidé par vos valeurs, vous recherchez l’authenticité et le sens intérieur.', es: 'Idealista y guiado por valores, buscas autenticidad y sentido interior.' } },
  // 2026-10-09: the result describes a framework, not measured empathy or leadership.
  ENFJ: { emoji: '🌟', en: 'Protagonist', ko: '주인공', desc: {"ko":"ENFJ 유형 설명은 성장 지원과 공동 목표에 대한 관심을 강조해요. 실제 능력과 상대의 필요는 대화와 행동으로 확인해요.","en":"The ENFJ description emphasizes supporting growth and shared goals. Check actual skills and others' needs through conversation and behavior.","ja":"ENFJの説明は成長支援や共通の目標への関心を重視します。実際の能力や相手の希望は対話と行動で確かめましょう。","zh":"ENFJ描述强调支持成长与共同目标。实际能力和他人的需求要通过对话与行为确认。","fr":"La description ENFJ souligne le soutien au développement et les objectifs communs. Vérifiez compétences et besoins par le dialogue et les actes.","es":"La descripción ENFJ destaca el apoyo al desarrollo y los objetivos comunes. Comprueba capacidades y necesidades mediante diálogo y acciones."} },
  ENFP: { emoji: '🎨', en: 'Campaigner', ko: '활동가', desc: { ko: '열정적이고 가능성을 잘 발견하는 연결형입니다. 사람과 아이디어를 엮어 새로운 흐름을 만듭니다.', en: 'Energetic and possibility-driven. You connect people and ideas to create new momentum.', ja: '情熱的で可能性を見つけるのが得意な接続型です。人とアイデアを結びつけます。', zh: '充满热情、善于发现可能性，能连接人与想法创造新动力。', fr: 'Énergique et porté par les possibilités, vous connectez personnes et idées.', es: 'Energético y orientado a posibilidades, conectas personas e ideas.' } },
  ISTJ: { emoji: '🛡️', en: 'Logistician', ko: '현실주의자', desc: { ko: '책임감과 정확성이 강한 실무형입니다. 검증된 방식으로 안정적인 결과를 만드는 데 강합니다.', en: 'Responsible and precise. You create stable results through proven methods and careful execution.', ja: '責任感と正確性の強い実務型です。検証された方法で安定した成果を出します。', zh: '负责且精准，擅长用经过验证的方法创造稳定结果。', fr: 'Responsable et précis, vous produisez des résultats stables par des méthodes éprouvées.', es: 'Responsable y preciso, produces resultados estables con métodos probados.' } },
  // 2026-10-09: a preference label is not a memory, care or aptitude assessment.
  ISFJ: { emoji: '🏠', en: 'Defender', ko: '수호자', desc: {"ko":"I·S·F·J 선호를 묶은 참고 설명이에요. 돌봄 의무나 기억력·적성을 판단하는 결과는 아니에요.","en":"A reference description of I, S, F and J preferences. It does not establish a duty to care, memory ability or aptitude.","ja":"I・S・F・Jの選好をまとめた参考説明です。世話の義務、記憶力、適性を判断する結果ではありません。","zh":"这是I、S、F、J偏好的参考说明，不代表照顾他人的义务，也不判断记忆力或职业适性。","fr":"Une description de référence des préférences I, S, F et J, sans devoir de prendre soin ni mesure de mémoire ou d’aptitude.","es":"Una descripción de referencia de las preferencias I, S, F y J. No establece una obligación de cuidar ni mide memoria o aptitud."} },
  ESTJ: { emoji: '⚖️', en: 'Executive', ko: '경영자', desc: { ko: '질서와 실행을 중시하는 관리자형입니다. 기준을 세우고 현실적인 성과를 이끌어냅니다.', en: 'Orderly and execution-focused. You set standards and drive practical outcomes.', ja: '秩序と実行を重視する管理型です。基準を定め、実用的な成果を導きます。', zh: '重视秩序和执行，善于设定标准并推动实际成果。', fr: 'Structuré et tourné vers l’exécution, vous fixez des standards et obtenez des résultats concrets.', es: 'Ordenado y orientado a ejecución, estableces estándares y logras resultados prácticos.' } },
  ESFJ: { emoji: '💛', en: 'Consul', ko: '집정관', desc: { ko: '관계와 책임을 중시하는 협력형입니다. 주변의 기대를 살피고 조화를 만드는 데 강합니다.', en: 'Relational and responsible. You notice expectations around you and build harmony through practical care.', ja: '関係と責任を重視する協力型です。周囲の期待を読み、調和を作ります。', zh: '重视关系与责任，能察觉周围期待并通过实际关怀建立和谐。', fr: 'Relationnel et responsable, vous créez de l’harmonie par une attention concrète.', es: 'Relacional y responsable, creas armonía mediante cuidado práctico.' } },
  ISTP: { emoji: '🔧', en: 'Virtuoso', ko: '장인', desc: { ko: '관찰력과 문제 해결력이 강한 실험형입니다. 직접 다뤄보며 구조와 작동 원리를 파악합니다.', en: 'Observant and hands-on. You understand systems by testing how they actually work.', ja: '観察力と問題解決力の強い実験型です。実際に触りながら仕組みを理解します。', zh: '观察敏锐、动手能力强，通过实际测试理解系统如何运作。', fr: 'Observateur et pratique, vous comprenez les systèmes en testant leur fonctionnement réel.', es: 'Observador y práctico, entiendes sistemas probando cómo funcionan.' } },
  ISFP: { emoji: '🎵', en: 'Adventurer', ko: '모험가', desc: { ko: '감각과 가치가 섬세한 표현형입니다. 조용하지만 자신만의 미감과 선택 기준이 분명합니다.', en: 'Sensitive, aesthetic, and values-aware. Quietly, you have a clear sense of what feels right.', ja: '感覚と価値観が繊細な表現型です。静かでも自分の美意識と基準があります。', zh: '敏感、有美感且重视价值，安静但有清晰的内在判断。', fr: 'Sensible et esthétique, vous avez un sens clair de ce qui sonne juste.', es: 'Sensible y estético, tienes un sentido claro de lo que se siente correcto.' } },
  ESTP: { emoji: '🚀', en: 'Entrepreneur', ko: '사업가', desc: { ko: '상황 판단과 행동력이 빠른 현실형입니다. 지금 보이는 기회를 붙잡고 직접 움직입니다.', en: 'Fast, realistic, and action-oriented. You seize visible opportunities and learn through movement.', ja: '判断と行動が速い現実型です。目の前の機会をつかみ、動きながら学びます。', zh: '快速、现实、行动导向，善于抓住眼前机会并在行动中学习。', fr: 'Rapide, réaliste et orienté action, vous saisissez les occasions visibles.', es: 'Rápido, realista y orientado a acción, aprovechas oportunidades visibles.' } },
  ESFP: { emoji: '🎉', en: 'Entertainer', ko: '연예인', desc: { ko: '현재의 분위기와 경험을 잘 살리는 표현형입니다. 사람들과 함께 활력을 만들고 즐거움을 나눕니다.', en: 'Expressive and present-focused. You create energy with people and bring experiences to life.', ja: '現在の雰囲気と経験を活かす表現型です。人と一緒に活力を生みます。', zh: '善于表达且关注当下，能与人共同创造活力并点亮体验。', fr: 'Expressif et présent, vous créez de l’énergie avec les autres.', es: 'Expresivo y presente, creas energía con otras personas.' } },
}

const DIMENSIONS: Record<DimKey, [DimValue, DimValue]> = {
  EI: ['E', 'I'],
  SN: ['S', 'N'],
  TF: ['T', 'F'],
  JP: ['J', 'P'],
}

const FRIEND_COMPARE_LABEL: Record<SupportedLang, string> = {
  ko: '친구와 검사 결과 비교',
  en: 'Compare results with a friend',
  ja: '友だちと検査結果を比較',
  zh: '与朋友比较测验结果',
  fr: 'Comparer les résultats avec un ami',
  es: 'Comparar resultados con un amigo',
}

export default function MbtiPersonalityTest({ locale }: { locale?: string }) {
  const l = lang(locale)
  const labels = LABELS[l]
  const questions = QUESTIONS[l].length > 0 ? QUESTIONS[l] : QUESTIONS.en
  const [answers, setAnswers] = useState<Record<string, DimValue>>({})
  const [current, setCurrent] = useState(0)
  const [showResult, setShowResult] = useState(false)
  // A shared/revisited result type read from the URL (?type=INTJ), independent of answers.
  const [forcedType, setForcedType] = useState<MbtiType | null>(null)

  // On mount, restore a shared result directly from the URL.
  useEffect(() => {
    const code = readResultCode('type')?.toUpperCase()
    if (code && Object.prototype.hasOwnProperty.call(TYPE_PROFILES, code)) {
      setForcedType(code as MbtiType)
      setShowResult(true)
    }
  }, [])

  const answeredCount = Object.keys(answers).length
  const isComplete = answeredCount === questions.length

  const computedType = (isComplete ? mbtiTypeFromResponses(answers) : 'ESTJ') as MbtiType
  const mbtiType = forcedType ?? computedType
  const preferenceScores = isComplete ? mbtiPreferenceScores(answers) : null

  const profile = TYPE_PROFILES[mbtiType]
  const nickname = l === 'ko' ? profile?.ko : l === 'en' ? profile?.en : TYPE_NICKNAMES[mbtiType]?.[l] ?? profile?.en
  const title = `${mbtiType} - ${nickname}`
  const deep = interpretMBTIDeep(mbtiType, COGNITIVE_STACK_BY_TYPE[mbtiType], l)

  function pick(value: DimValue) {
    if (Object.keys(answers).length === 0) gaEvent('test_started', { test_id: 'mbti' })
    const question = questions[current]
    const next = { ...answers, [question.id]: value }
    setAnswers(next)
    if (current + 1 >= questions.length) setShowResult(true)
    else setCurrent(current + 1)
  }

  function previous() {
    if (current > 0) setCurrent(current - 1)
  }

  // Keep the URL in sync with the visible result so it is shareable/revisitable.
  useEffect(() => {
    if (showResult && (isComplete || forcedType) && profile) {
      writeResultCode('type', mbtiType)
    }
  }, [showResult, isComplete, forcedType, mbtiType, profile])

  // Record the result once, only for an actual completion (not a shared-link revisit via forcedType).
  useEffect(() => {
    if (!showResult || !isComplete || !profile) return
    recordTestResult({
      kind: 'psychometric',
      testId: 'mbti',
      title: labels.title,
      resultLabel: title,
      inputs: { answers },
      result: { type: mbtiType },
      locale: l,
      sourcePath: `/${l}/mbti/test`,
    })
    recordAssessmentResult(buildMbtiResult(answers, {
      locale: l,
      sourcePath: `/${l}/mbti/test`,
    }))
    gaEvent('test_completed', { test_id: 'mbti' })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showResult, isComplete])

  if (showResult && (isComplete || forcedType) && profile) {
    return (
      <section className="not-prose rounded-2xl border border-border bg-card p-6 shadow-sm md:p-8">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-primary">{labels.resultLabel}</p>
          <ResultSymbol id="mbti" variant={mbtiType} fallback={profile.emoji} className="mx-auto mt-4 h-28 w-28" />
          <h2 className="mt-4 text-3xl font-black text-foreground">{title}</h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-slate-700">{profile.desc[l]}</p>
        </div>
        <div className="mt-8 grid gap-3 sm:grid-cols-4">
          {Object.entries(DIMENSIONS).map(([dim, values]) => (
            <div key={dim} className="rounded-xl bg-card p-4 text-center">
              <p className="text-xs font-semibold text-muted-foreground">{dim}</p>
              <p className="mt-1 text-2xl font-black text-foreground">{mbtiType.includes(values[0]) ? values[0] : values[1]}</p>
              {preferenceScores && (
                <>
                  <p className="mt-1 text-[11px] font-semibold text-muted-foreground">
                    {values[0]} {preferenceScores[dim as DimKey]}% · {values[1]} {100 - preferenceScores[dim as DimKey]}%
                    {/* 2026-12-14: 문항이 적어 100%·0%가 쉽게 나온다. 숫자 옆에 강도를 말로 붙여 단정처럼 읽히지 않게 한다. */}
                    <span className="block">{preferenceStrength(preferenceScores[dim as DimKey], l)}</span>
                  </p>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-200" aria-hidden="true">
                    <div className="h-full bg-primary" style={{ width: `${preferenceScores[dim as DimKey]}%` }} />
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
        <p className="mt-6 rounded-xl bg-muted p-4 text-sm leading-6 text-foreground">{labels.note}</p>

        <section className="mt-8 border-t border-border pt-6">
          <h3 className="text-xl font-black text-foreground">{labels.deepTitle}</h3>
          <p className="mt-3 leading-7 text-slate-700">{sl(deep.typeNarrative, l)}</p>
          <p className="mt-3 leading-7 text-slate-600">{sl(deep.worldview, l)}</p>

          <details className="group mt-5 rounded-xl border border-border p-4">
            <summary className="cursor-pointer list-none font-bold text-foreground">{mbtiType === 'ENFJ' ? sl({ ko: '시도할 행동 / 돌아볼 질문', en: 'Actions to try / Questions to reflect on', ja: '試す行動 / 振り返る問い', zh: '可尝试的行动 / 反思问题', fr: 'Actions à essayer / Questions de réflexion', es: 'Acciones que probar / Preguntas para reflexionar' }, l) : `${labels.strengthsTitle} / ${labels.challengesTitle}`}</summary>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <ul className="space-y-2 text-sm leading-6 text-slate-700">
                {deep.strengths.map((s, i) => <li key={i}>· {sl(s, l)}</li>)}
              </ul>
              <ul className="space-y-2 text-sm leading-6 text-slate-700">
                {deep.challenges.map((c, i) => <li key={i}>· {sl(c, l)}</li>)}
              </ul>
            </div>
          </details>

          <details className="group mt-3 rounded-xl border border-border p-4">
            <summary className="cursor-pointer list-none font-bold text-foreground">{labels.cognitiveStackTitle}</summary>
            <div className="mt-4 grid gap-3 sm:grid-cols-4">
              {([
                ['dominant', deep.cognitiveStack.dominant],
                ['auxiliary', deep.cognitiveStack.auxiliary],
                ['tertiary', deep.cognitiveStack.tertiary],
                ['inferior', deep.cognitiveStack.inferior],
              ] as const).map(([role, fn]) => (
                <div key={role} className="rounded-lg bg-card p-3 text-center">
                  <p className="text-[11px] font-semibold text-muted-foreground">{labels.functionRole[role]}</p>
                  <p className="mt-1 text-lg font-black text-foreground">{fn.code}</p>
                  <p className="mt-1 text-xs text-slate-600">{sl(fn.name, l)}</p>
                  {mbtiType === 'ENFJ' && MBTI_DEEP_DATA.ENFJ.cognitiveReadings?.[fn.code] && (
                    <p className="mt-2 text-xs leading-6 text-muted-foreground">{sl(MBTI_DEEP_DATA.ENFJ.cognitiveReadings[fn.code]!, l)}</p>
                  )}
                </div>
              ))}
            </div>
          </details>

          <details className="group mt-3 rounded-xl border border-border p-4">
            <summary className="cursor-pointer list-none font-bold text-foreground">{labels.growthTitle} / {labels.lifeTitle}</summary>
            <p className="mt-3 text-sm leading-6 text-slate-700">{sl(deep.growthPath, l)}</p>
            <p className="mt-3 text-sm leading-6 text-slate-700">{sl(deep.lifeImplications, l)}</p>
          </details>
        </section>

        <div className="mt-6">
          <FunTypeCards
            locale={l}
            card={pickFunCard(MBTI_FUN, mbtiType, l)}
            systemName={funSystemName('mbti', l)}
            resultName={title}
            facts={[profile.desc[l]]}
            pageUrl={`https://oiyo.net/${l}/mbti/test/`}
            analyticsId="mbti"
          />
        </div>

        <ShareResultButton
          locale={l}
          heading={labels.title}
          resultTitle={title}
          emoji={profile.emoji}
          description={profile.desc[l]}
          symbolSrc={resultSymbolSrc('mbti', mbtiType)}
          onShareClick={() => gaEvent('share_click', { test_id: 'mbti' })}
        />
        <CopyResultLink locale={l} onCopyClick={() => gaEvent('share_click', { test_id: 'mbti' })} />
        {/* 둘이 하는 결과 링크: 직접 끝낸 결과에만 단다. 남의 공유 링크(?type=)로 본 결과로 초대하면 내 것이 아니게 된다. */}
        {isComplete && (
          <PairResultPanel
            locale={l}
            testId="mbti"
            myCode={mbtiType}
            isValid={isMbtiCode}
            renderCompare={(theirs) => <MbtiPairCompare locale={l} mine={mbtiType} theirs={theirs} />}
          />
        )}
        <ResultNextSteps
          locale={l}
          links={[
            // 2026-12-14: 상세 해설은 따로 뜬 파란 버튼이었다. 결과 아래 버튼이 9개로 쌓여 '더 보기' 묶음의 첫 줄로 옮겼다.
            { href: `/${l}/mbti/${mbtiType.toLowerCase()}/`, label: PRIMARY_GUIDE_LABEL[l](mbtiType) },
            { href: `/${l}/circle/`, label: FRIEND_COMPARE_LABEL[l] },
            { href: `/${l}/mbti/hobbies/`, label: ({ ko: `✨ ${mbtiType} 추천 취미`, en: `✨ ${mbtiType} hobbies`, ja: `✨ ${mbtiType}のおすすめ趣味`, zh: `✨ ${mbtiType} 推荐兴趣`, fr: `✨ Loisirs pour ${mbtiType}`, es: `✨ Aficiones para ${mbtiType}` } as Record<string, string>)[l] ?? `✨ ${mbtiType} hobbies` },
          ]}
        />
        <button
          type="button"
          onClick={() => { setAnswers({}); setCurrent(0); setShowResult(false); setForcedType(null); clearResultCode('type') }}
          className="mt-6 min-h-12 w-full rounded-xl border border-border bg-card px-5 py-3 text-sm font-bold text-foreground transition hover:bg-muted"
        >
          {labels.retake}
        </button>
      </section>
    )
  }

  const question = questions[current]
  return (
    <>
    <PairArrivedNote locale={l} testId="mbti" isValid={isMbtiCode} />
    <Questionnaire<DimValue>
      title={labels.title}
      subtitle={labels.subtitle}
      question={question.text}
      questionLabel={labels.progress(current, questions.length)}
      progress={Math.round((current / questions.length) * 100)}
      options={[question.a, question.b].map((option) => ({ label: option.text, value: option.value }))}
      selectedValue={answers[question.id]}
      previousLabel={{ ko: '이전 질문', en: 'Previous question', ja: '前の質問', zh: '上一题', fr: 'Question précédente', es: 'Pregunta anterior' }[l]}
      onPrevious={current > 0 ? previous : undefined}
      onSelect={pick}
    />
    </>
  )
}
