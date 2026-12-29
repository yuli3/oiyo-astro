import { useState } from "react";
import type { Locale } from "../../i18n";
import { displayCountryName, type ReincarnationCountry as Country } from "../../lib/reincarnation";
import {
  LIFE_STATS_META,
  TAKE_HOME_TOOLS,
  lifeMap,
  lifeStatsFor,
  oneInChildren,
  phaseYears,
  type LifePhase,
  type LifeStats,
} from "../../lib/reincarnation-life";
import CountryFlag from "./CountryFlag";
import ReincarnationStages from "./ReincarnationStages";
import { gaEvent } from "../../lib/analytics/ga-event";

/**
 * 환생 결과 아래에 붙는 "그다음 삶": 탄생 카드, 인생 지도 100칸, 같은 1초에 태어난 4명.
 * 2026-10-13 세운이 고른 1in8b.life 참고 1차 묶음. 나라 평균을 보여 줄 뿐 한 사람의
 * 삶을 예측하지 않는다. 아동 사망 같은 무거운 숫자는 꾸미지 않고 숫자 그대로 쓴다.
 */

interface Props {
  locale: Locale;
  country: Country;
  home: Country;
  sameSecond: Country[];
  onSelect: (row: Country) => void;
}

type Copy = Record<Locale, string>;

const COPY = {
  card: { ko: "탄생 카드", en: "Birth card", ja: "誕生カード", zh: "出生卡", fr: "Carte de naissance", es: "Tarjeta de nacimiento" },
  cardNote: {
    ko: "이 나라에서 태어난 사람의 평균이에요. 한 사람의 삶을 예측하지 않아요.",
    en: "These are averages for people born in this country. They do not predict any one life.",
    ja: "この国で生まれた人の平均です。一人の人生を予測するものではありません。",
    zh: "这是该国出生者的平均值，不预测任何一个人的人生。",
    fr: "Ce sont des moyennes pour ce pays. Elles ne prédisent aucune vie en particulier.",
    es: "Son promedios de este país. No predicen ninguna vida concreta.",
  },
  lifeExpectancy: { ko: "기대수명", en: "Life expectancy", ja: "平均寿命", zh: "预期寿命", fr: "Espérance de vie", es: "Esperanza de vida" },
  childMortality: { ko: "5살이 되기 전", en: "Before age 5", ja: "5歳になる前", zh: "5岁之前", fr: "Avant 5 ans", es: "Antes de los 5 años" },
  schooling: { ko: "평균 교육", en: "Schooling", ja: "平均教育年数", zh: "平均受教育", fr: "Scolarité", es: "Escolaridad" },
  dailyIncome: { ko: "하루 소득 중간값", en: "Median daily income", ja: "1日の所得の中央値", zh: "每日收入中位数", fr: "Revenu médian par jour", es: "Ingreso diario mediano" },
  internet: { ko: "인터넷 사용", en: "Internet use", ja: "インターネット利用", zh: "使用互联网", fr: "Usage d’Internet", es: "Uso de internet" },
  years: { ko: "{n}년", en: "{n} years", ja: "{n}年", zh: "{n}年", fr: "{n} ans", es: "{n} años" },
  childOneIn: { ko: "아이 {n}명 중 1명이 세상을 떠나요", en: "1 in {n} children dies", ja: "子ども{n}人に1人が亡くなります", zh: "每{n}个孩子中有1个夭折", fr: "1 enfant sur {n} meurt", es: "Muere 1 de cada {n} niños" },
  people: { ko: "인구의 {n}%", en: "{n}% of people", ja: "人口の{n}%", zh: "人口的{n}%", fr: "{n} % de la population", es: "{n}% de la población" },
  dollars: { ko: "하루 ${n}", en: "${n} a day", ja: "1日${n}", zh: "每天${n}", fr: "{n} $ par jour", es: "${n} al día" },
  incomeYear: { ko: "{y}년 조사, 2021년 물가 기준", en: "{y} survey, 2021 prices", ja: "{y}年調査・2021年価格", zh: "{y}年调查，2021年价格", fr: "enquête {y}, prix 2021", es: "encuesta {y}, precios de 2021" },
  noData: { ko: "자료 없음", en: "No data", ja: "データなし", zh: "无数据", fr: "Pas de données", es: "Sin datos" },
  homeValue: { ko: "{home}: {v}", en: "{home}: {v}", ja: "{home}: {v}", zh: "{home}：{v}", fr: "{home} : {v}", es: "{home}: {v}" },
  save: { ko: "카드 이미지 저장·공유", en: "Save or share the card", ja: "カード画像を保存・共有", zh: "保存或分享卡片", fr: "Enregistrer ou partager la carte", es: "Guardar o compartir la tarjeta" },
  map: { ko: "인생 지도 100칸", en: "Life in 100 squares", ja: "人生マップ100マス", zh: "人生地图100格", fr: "Une vie en 100 cases", es: "La vida en 100 casillas" },
  mapNote: {
    ko: "1칸이 1년이에요. 평균 기대수명과 평균 교육 연수로만 나눈 그림이라, 실제 삶은 이보다 짧거나 길어요.",
    en: "One square is one year, split only by average life expectancy and schooling. Real lives run shorter or longer.",
    ja: "1マスが1年です。平均寿命と平均教育年数だけで分けた図で、実際の人生はこれより短くも長くもなります。",
    zh: "一格是一年，只按平均寿命和平均受教育年数划分，真实人生会更短或更长。",
    fr: "Une case par an, découpée seulement selon l’espérance de vie et la scolarité moyennes. Les vraies vies sont plus courtes ou plus longues.",
    es: "Cada casilla es un año, dividida solo por la esperanza de vida y la escolaridad medias. Las vidas reales son más cortas o más largas.",
  },
  early: { ko: "어린 시절", en: "Early years", ja: "幼少期", zh: "幼年", fr: "Petite enfance", es: "Primera infancia" },
  school: { ko: "학교", en: "School", ja: "学校", zh: "上学", fr: "École", es: "Escuela" },
  work: { ko: "일하는 시기", en: "Working years", ja: "働く時期", zh: "工作期", fr: "Vie active", es: "Vida laboral" },
  later: { ko: "65세 뒤", en: "After 65", ja: "65歳以降", zh: "65岁以后", fr: "Après 65 ans", es: "Después de los 65" },
  beyond: { ko: "평균 수명 뒤", en: "Past the average", ja: "平均寿命の先", zh: "超过平均寿命", fr: "Au-delà de la moyenne", es: "Más allá del promedio" },
  sameSecond: { ko: "같은 1초에 태어난 4명", en: "Four others born in the same second", ja: "同じ1秒に生まれた4人", zh: "同一秒出生的另外4人", fr: "Quatre autres nés la même seconde", es: "Otros cuatro nacidos en el mismo segundo" },
  sameSecondNote: {
    ko: "세계에서는 1초에 아기가 약 4명 태어나요. 출생 비중대로 뽑은 같은 순간의 다른 삶이에요.",
    en: "About four babies are born every second. These are other lives from that same moment, drawn by birth share.",
    ja: "世界では1秒に約4人の赤ちゃんが生まれます。出生比重で選んだ、同じ瞬間の別の人生です。",
    zh: "全球每秒约有4个婴儿出生。这是按出生比重抽出的同一时刻的其他人生。",
    fr: "Environ quatre bébés naissent chaque seconde. Voici d’autres vies du même instant, tirées selon la part des naissances.",
    es: "Nacen unos cuatro bebés por segundo. Estas son otras vidas de ese mismo instante, sorteadas según la proporción de nacimientos.",
  },
  storyBorn: { ko: "당신은 {country}에서 태어났어요.", en: "You were born in {country}.", ja: "あなたは{country}に生まれました。", zh: "你出生在{country}。", fr: "Cette fois, vous naissez : {country}.", es: "Naciste en {country}." },
  storyLife: { ko: "이곳 사람들은 평균 {n}년을 살아요.", en: "People here live {n} years on average.", ja: "ここの人は平均{n}年生きます。", zh: "这里的人平均活{n}岁。", fr: "Ici, on vit en moyenne {n} ans.", es: "Aquí la gente vive {n} años de media." },
  storyLonger: { ko: "{home}보다 {d}년 길어요.", en: "That’s {d} years longer than {home}.", ja: "{home}より{d}年長いです。", zh: "比{home}长{d}年。", fr: "C’est {d} ans de plus que pour {home}.", es: "Son {d} años más que en {home}." },
  storyShorter: { ko: "{home}보다 {d}년 짧아요.", en: "That’s {d} years shorter than {home}.", ja: "{home}より{d}年短いです。", zh: "比{home}短{d}年。", fr: "C’est {d} ans de moins que pour {home}.", es: "Son {d} años menos que en {home}." },
  storyChildHigh: {
    ko: "같은 해 태어난 아이 {n}명 중 1명은 다섯 살 생일을 맞지 못해요.",
    en: "Of the children born the same year, 1 in {n} won’t reach a fifth birthday.",
    ja: "同じ年に生まれた子どもの{n}人に1人は、5歳の誕生日を迎えられません。",
    zh: "同年出生的孩子里，每{n}个就有1个活不到5岁生日。",
    fr: "Parmi les enfants nés la même année, 1 sur {n} n’atteindra pas ses cinq ans.",
    es: "De los niños nacidos ese año, 1 de cada {n} no llegará a cumplir cinco años.",
  },
  storyChildLow: {
    ko: "다섯 살 전에 세상을 떠나는 아이는 {n}명 중 1명뿐이에요.",
    en: "Only 1 child in {n} dies before age five.",
    ja: "5歳になる前に亡くなる子どもは{n}人に1人だけです。",
    zh: "5岁前夭折的孩子只有{n}分之一。",
    fr: "Seul 1 enfant sur {n} meurt avant cinq ans.",
    es: "Solo 1 de cada {n} niños muere antes de los cinco años.",
  },
  storyAdult: {
    ko: "어른이 되면 하루 ${x} 정도로 살아가고, 열 명 중 {k}명은 인터넷을 써요.",
    en: "As an adult you’d live on about ${x} a day, and {k} in 10 people around you use the internet.",
    ja: "大人になると1日${x}ほどで暮らし、10人中{k}人がインターネットを使います。",
    zh: "长大后每天大约靠${x}生活，身边10个人里有{k}个上网。",
    fr: "Adulte, vous vivriez avec environ {x} $ par jour, et {k} personnes sur 10 autour de vous utilisent Internet.",
    es: "De adulto vivirías con unos ${x} al día, y {k} de cada 10 personas a tu alrededor usan internet.",
  },
  source: { ko: "출처", en: "Source", ja: "出典", zh: "来源", fr: "Source", es: "Fuente" },
  // 2026-12-29 세운: 그 나라의 세율·복지·직업·소득·생활수준·영양. 값이 있는 칸만 보인다.
  economy: { ko: "이 나라의 살림살이", en: "How this country lives", ja: "この国の暮らしぶり", zh: "这个国家的生活状况", fr: "La vie dans ce pays", es: "Cómo se vive en este país" },
  economyNote: {
    ko: "세금·복지는 나라 전체 숫자, 나머지는 사람들 평균이에요. 집 넓이는 나라끼리 견줄 공식 자료가 없어서 화장실·전기로 대신했어요.",
    en: "Tax and welfare are country-wide figures; the rest are averages for people. No official data compares home sizes across countries, so sanitation and electricity stand in.",
    ja: "税金と福祉は国全体の数字、そのほかは人々の平均です。住まいの広さを国どうしで比べる公式データがないため、トイレと電気で代えています。",
    zh: "税收和福利是全国数字，其余是人均。各国住房面积没有可比的官方数据，所以用卫生厕所和电力代替。",
    fr: "Impôts et protection sociale sont des chiffres nationaux ; le reste, des moyennes par personne. Aucune donnée officielle ne compare la taille des logements entre pays : l’assainissement et l’électricité en tiennent lieu.",
    es: "Impuestos y gasto social son cifras del país; lo demás, promedios por persona. No hay datos oficiales que comparen el tamaño de las viviendas entre países, así que usamos saneamiento y electricidad.",
  },
  taxRevenue: { ko: "세금 (경제 규모 대비)", en: "Tax (share of GDP)", ja: "税金（GDP比）", zh: "税收（占GDP）", fr: "Impôts (part du PIB)", es: "Impuestos (% del PIB)" },
  taxSub: { ko: "사회보험료 포함, {y}년", en: "incl. social contributions, {y}", ja: "社会保険料を含む・{y}年", zh: "含社会保险缴费，{y}年", fr: "cotisations sociales comprises, {y}", es: "incluye cotizaciones sociales, {y}" },
  socialSpending: { ko: "복지 지출 (경제 규모 대비)", en: "Social spending (share of GDP)", ja: "社会保障支出（GDP比）", zh: "社会福利支出（占GDP）", fr: "Dépenses sociales (part du PIB)", es: "Gasto social (% del PIB)" },
  socialProtection: { ko: "복지 혜택을 받는 사람", en: "People reached by social programs", ja: "社会保障を受ける人", zh: "获得社会保障的人", fr: "Personnes couvertes par une aide sociale", es: "Personas con alguna ayuda social" },
  vulnerableJobs: { ko: "고용 계약 없이 하는 일", en: "Work without an employment contract", ja: "雇用契約のない仕事", zh: "没有雇佣合同的工作", fr: "Travail sans contrat de travail", es: "Trabajo sin contrato laboral" },
  vulnerableSub: { ko: "혼자 하는 장사·가족 일 돕기", en: "own-account work or unpaid family work", ja: "自営・家族の仕事の手伝い", zh: "自营或帮家里干活", fr: "à son compte ou aide familiale", es: "por cuenta propia o ayuda familiar" },
  farmJobs: { ko: "농사짓는 사람", en: "People working in farming", ja: "農業で働く人", zh: "务农的人", fr: "Personnes travaillant dans l’agriculture", es: "Personas que trabajan en el campo" },
  workers: { ko: "일하는 사람의 {n}%", en: "{n}% of workers", ja: "働く人の{n}%", zh: "劳动者的{n}%", fr: "{n} % des actifs", es: "{n}% de quienes trabajan" },
  incomePerPerson: { ko: "1인 소득 (1년)", en: "Income per person (a year)", ja: "1人あたり所得（年）", zh: "人均收入（每年）", fr: "Revenu par habitant (par an)", es: "Ingreso por persona (al año)" },
  incomeSub: { ko: "물가 차이를 맞춘 국제 달러", en: "international $, adjusted for prices", ja: "物価差を調整した国際ドル", zh: "按物价调整的国际元", fr: "dollars internationaux, corrigés des prix", es: "dólares internacionales, ajustados por precios" },
  perYear: { ko: "${n}", en: "${n}", ja: "${n}", zh: "${n}", fr: "{n} $", es: "${n}" },
  sanitation: { ko: "깨끗한 화장실", en: "Basic toilets", ja: "衛生的なトイレ", zh: "卫生厕所", fr: "Toilettes salubres", es: "Baño higiénico" },
  electricity: { ko: "전기", en: "Electricity", ja: "電気", zh: "电力", fr: "Électricité", es: "Electricidad" },
  calories: { ko: "하루 먹을거리 열량", en: "Food energy per day", ja: "1日の食べ物のカロリー", zh: "每日食物热量", fr: "Calories disponibles par jour", es: "Calorías disponibles al día" },
  kcal: { ko: "{n}kcal", en: "{n} kcal", ja: "{n}kcal", zh: "{n}千卡", fr: "{n} kcal", es: "{n} kcal" },
  undernourished: { ko: "끼니가 모자란 사람", en: "Undernourished", ja: "栄養不足の人", zh: "营养不足的人", fr: "Personnes sous-alimentées", es: "Personas subalimentadas" },
  under25: { ko: "2.5% 미만", en: "under 2.5%", ja: "2.5%未満", zh: "低于2.5%", fr: "moins de 2,5 %", es: "menos del 2,5%" },
  workHours: { ko: "1년에 일하는 시간", en: "Hours worked a year", ja: "1年に働く時間", zh: "每年工作时间", fr: "Heures travaillées par an", es: "Horas trabajadas al año" },
  hours: { ko: "{n}시간", en: "{n} hours", ja: "{n}時間", zh: "{n}小时", fr: "{n} heures", es: "{n} horas" },
  happiness: { ko: "삶 만족 점수", en: "Life satisfaction", ja: "生活満足度", zh: "生活满意度", fr: "Satisfaction de vie", es: "Satisfacción con la vida" },
  outOf10: { ko: "10점 중 {n}점", en: "{n} out of 10", ja: "10点中{n}点", zh: "10分中的{n}分", fr: "{n} sur 10", es: "{n} de 10" },
  storyWork: {
    ko: "일하는 사람 10명 중 {a}명은 농사를 짓고, {b}명은 고용 계약 없이 일해요.",
    en: "Of every 10 workers, {a} farm and {b} work without an employment contract.",
    ja: "働く人10人のうち{a}人は農業をし、{b}人は雇用契約なしで働いています。",
    zh: "每10个劳动者中，{a}个务农，{b}个没有雇佣合同。",
    fr: "Sur 10 actifs, {a} travaillent dans l’agriculture et {b} sans contrat de travail.",
    es: "De cada 10 personas que trabajan, {a} están en el campo y {b} trabajan sin contrato.",
  },
  takeHome: {
    ko: "이 나라에서 월급을 받으면 손에 쥐는 돈은? 실수령액 계산기",
    en: "What would a salary here leave you after tax? Take-home pay calculator",
    ja: "この国で給料をもらうと手取りはいくら？ 手取り計算機",
    zh: "在这个国家领工资，到手多少？到手工资计算器",
    fr: "Combien resterait-il d’un salaire ici ? Calculateur de salaire net",
    es: "¿Cuánto te quedaría de un sueldo aquí? Calculadora de sueldo neto",
  },
} satisfies Record<string, Copy>;

const PHASES: LifePhase[] = ["early", "school", "work", "later", "beyond"];

// 캔버스 이미지에는 CSS 토큰을 쓸 수 없어 같은 계열의 값을 적는다(global.css chart-3/8/2/7, muted).
const PHASE_HEX: Record<LifePhase, string> = {
  early: "#b39f4a",
  school: "#3f87a3",
  work: "#5e9a6a",
  later: "#c4853f",
  beyond: "#e4e9da",
};

function fill(template: string, values: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? "");
}

function num(n: number, locale: Locale, digits = 1): string {
  return new Intl.NumberFormat(locale === "zh" ? "zh-CN" : locale, { maximumFractionDigits: digits }).format(n);
}

type StatLine = { key: keyof typeof COPY; value: string | null; sub?: string };

const pct = (n: number, locale: Locale) => fill(COPY.people[locale], { n: num(n, locale, 0) });

// 나라 살림 칸. 값이 없는 칸은 빼서 "자료 없음"이 줄줄이 붙지 않게 한다.
function economyLines(stats: LifeStats, locale: Locale): StatLine[] {
  const rows: (StatLine | null)[] = [
    stats.taxRevenue !== undefined
      ? { key: "taxRevenue", value: `${num(stats.taxRevenue, locale)}%`, sub: fill(COPY.taxSub[locale], { y: String(stats.taxRevenueYear ?? "") }) }
      : null,
    stats.socialSpending !== undefined
      ? { key: "socialSpending", value: `${num(stats.socialSpending, locale)}%` }
      : stats.socialProtection !== undefined
        ? { key: "socialProtection", value: pct(stats.socialProtection, locale) }
        : null,
    stats.incomePerPerson !== undefined
      ? { key: "incomePerPerson", value: fill(COPY.perYear[locale], { n: num(stats.incomePerPerson, locale, 0) }), sub: COPY.incomeSub[locale] }
      : null,
    stats.vulnerableJobs !== undefined
      ? { key: "vulnerableJobs", value: fill(COPY.workers[locale], { n: num(stats.vulnerableJobs, locale, 0) }), sub: COPY.vulnerableSub[locale] }
      : null,
    stats.farmJobs !== undefined ? { key: "farmJobs", value: fill(COPY.workers[locale], { n: num(stats.farmJobs, locale, 0) }) } : null,
    stats.workHours !== undefined ? { key: "workHours", value: fill(COPY.hours[locale], { n: num(stats.workHours, locale, 0) }) } : null,
    stats.sanitation !== undefined ? { key: "sanitation", value: pct(stats.sanitation, locale) } : null,
    stats.electricity !== undefined ? { key: "electricity", value: pct(stats.electricity, locale) } : null,
    stats.calories !== undefined ? { key: "calories", value: fill(COPY.kcal[locale], { n: num(stats.calories, locale, 0) }) } : null,
    stats.undernourished !== undefined
      ? { key: "undernourished", value: stats.undernourished <= 2.5 ? COPY.under25[locale] : pct(stats.undernourished, locale) }
      : null,
    stats.happiness !== undefined ? { key: "happiness", value: fill(COPY.outOf10[locale], { n: num(stats.happiness, locale) }) } : null,
  ];
  return rows.filter((row): row is StatLine => row !== null);
}

function statLines(stats: LifeStats, locale: Locale): StatLine[] {
  const children = oneInChildren(stats.childMortality);
  return [
    {
      key: "lifeExpectancy",
      value: stats.lifeExpectancy !== undefined ? fill(COPY.years[locale], { n: num(stats.lifeExpectancy, locale) }) : null,
    },
    { key: "childMortality", value: children !== null ? fill(COPY.childOneIn[locale], { n: num(children, locale, 0) }) : null },
    { key: "schooling", value: stats.schooling !== undefined ? fill(COPY.years[locale], { n: num(stats.schooling, locale) }) : null },
    {
      key: "dailyIncome",
      value: stats.dailyIncome !== undefined ? fill(COPY.dollars[locale], { n: num(stats.dailyIncome, locale, stats.dailyIncome < 10 ? 2 : 0) }) : null,
      sub: stats.dailyIncomeYear ? fill(COPY.incomeYear[locale], { y: String(stats.dailyIncomeYear) }) : undefined,
    },
    { key: "internet", value: stats.internet !== undefined ? fill(COPY.people[locale], { n: num(stats.internet, locale, 0) }) : null },
  ];
}

// 2026-10-13 세운: "흥미·호기심을 높이되 자연스러운 문체". 표보다 먼저 읽히는 두세 문장.
// 아동 사망은 50명 중 1명보다 흔하면 그대로 말하고, 드물면 "뿐"으로 말한다. 꾸미지 않는다.
function story(stats: LifeStats, homeStats: LifeStats, name: string, homeName: string, isHome: boolean, locale: Locale): string[] {
  const out = [fill(COPY.storyBorn[locale], { country: name })];
  if (stats.lifeExpectancy !== undefined) {
    let line = fill(COPY.storyLife[locale], { n: num(stats.lifeExpectancy, locale, 0) });
    const diff = homeStats.lifeExpectancy !== undefined ? Math.round(stats.lifeExpectancy - homeStats.lifeExpectancy) : 0;
    if (!isHome && Math.abs(diff) >= 1) {
      line += ` ${fill((diff > 0 ? COPY.storyLonger : COPY.storyShorter)[locale], { home: homeName, d: String(Math.abs(diff)) })}`;
    }
    out.push(line);
  }
  const children = oneInChildren(stats.childMortality);
  if (children !== null) {
    out.push(fill((children <= 50 ? COPY.storyChildHigh : COPY.storyChildLow)[locale], { n: num(children, locale, 0) }));
  }
  if (stats.dailyIncome !== undefined && stats.internet !== undefined) {
    out.push(fill(COPY.storyAdult[locale], {
      x: num(stats.dailyIncome, locale, stats.dailyIncome < 10 ? 1 : 0),
      k: String(Math.round(stats.internet / 10)),
    }));
  }
  if (stats.farmJobs !== undefined && stats.vulnerableJobs !== undefined) {
    out.push(fill(COPY.storyWork[locale], {
      a: String(Math.round(stats.farmJobs / 10)),
      b: String(Math.round(stats.vulnerableJobs / 10)),
    }));
  }
  return out;
}

function phaseClass(phase: LifePhase | null): string {
  if (phase === "early") return "bg-chart-3";
  if (phase === "school") return "bg-chart-8";
  if (phase === "work") return "bg-chart-2";
  if (phase === "later") return "bg-chart-7";
  return "bg-muted";
}

function LifeGrid({ label, summary, cells }: { label: string; summary: string; cells: (LifePhase | null)[] }) {
  return (
    <figure className="min-w-0">
      <figcaption className="mb-2 truncate text-xs font-semibold text-muted-foreground">{label}</figcaption>
      <div role="img" aria-label={`${label}: ${summary}`} className="grid grid-cols-10 gap-0.5">
        {cells.map((cell, age) => (
          <span key={age} className={`aspect-square rounded-sm ${phaseClass(cell)}`} />
        ))}
      </div>
    </figure>
  );
}

// 교육 연수가 없는 나라는 학교 칸이 0이 아니라 "모름"이다. 0으로 적으면 학교를 안 간다고 읽힌다.
function yearsLabel(stats: LifeStats, cells: (LifePhase | null)[], phase: LifePhase, locale: Locale): string {
  if (phase === "school" && stats.schooling === undefined) return COPY.noData[locale];
  return String(phaseYears(cells, phase));
}

function summarize(cells: (LifePhase | null)[], locale: Locale): string {
  return PHASES.map((phase) => `${COPY[phase][locale]} ${phaseYears(cells, phase)}`).join(", ");
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

async function shareCard(locale: Locale, name: string, lines: StatLine[], cells: (LifePhase | null)[]) {
  const W = 1080;
  const H = 1350;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.fillStyle = "#f7f8f2";
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "#ffffff";
  roundRect(ctx, 60, 60, W - 120, H - 120, 40);
  ctx.fill();

  ctx.fillStyle = "#6b7a5c";
  ctx.font = "600 34px sans-serif";
  ctx.fillText(COPY.card[locale], 120, 150);
  ctx.fillStyle = "#1f2a1a";
  ctx.font = "800 84px sans-serif";
  ctx.fillText(name.length > 16 ? `${name.slice(0, 15)}…` : name, 120, 250);

  let y = 340;
  for (const line of lines) {
    ctx.fillStyle = "#6b7a5c";
    ctx.font = "500 30px sans-serif";
    ctx.fillText(COPY[line.key][locale], 120, y);
    ctx.fillStyle = "#1f2a1a";
    ctx.font = "700 40px sans-serif";
    ctx.fillText(line.value ?? COPY.noData[locale], 120, y + 48);
    y += 110;
  }

  // 인생 지도 100칸: 오른쪽 아래 10×10.
  const size = 34;
  const gap = 4;
  const gx = W - 120 - (size * 10 + gap * 9);
  const gy = 340;
  cells.forEach((cell, i) => {
    ctx.fillStyle = PHASE_HEX[cell ?? "beyond"];
    roundRect(ctx, gx + (i % 10) * (size + gap), gy + Math.floor(i / 10) * (size + gap), size, size, 6);
    ctx.fill();
  });
  ctx.fillStyle = "#6b7a5c";
  ctx.font = "500 26px sans-serif";
  ctx.fillText(COPY.map[locale], gx, gy + 10 * (size + gap) + 30);

  ctx.fillStyle = "#4d7a2a";
  ctx.font = "800 44px sans-serif";
  ctx.fillText("OIYO", 120, H - 130);
  ctx.fillStyle = "#8a9680";
  ctx.font = "500 28px sans-serif";
  ctx.fillText("oiyo.net", 250, H - 130);

  const blob: Blob | null = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
  if (!blob) return null;
  const file = new File([blob], "oiyo-birth-card.png", { type: "image/png" });
  const nav = navigator as Navigator & { canShare?: (data: unknown) => boolean };
  if (nav.canShare && nav.canShare({ files: [file] })) {
    await navigator.share({ files: [file], title: `${COPY.card[locale]} · ${name}`, url: window.location.href } as ShareData);
    return "shared" as const;
  }
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "oiyo-birth-card.png";
  a.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  return "downloaded" as const;
}

export default function ReincarnationLife({ locale, country, home, sameSecond, onSelect }: Props) {
  const [busy, setBusy] = useState(false);
  const name = displayCountryName(country.iso2, locale, country.name);
  const homeName = displayCountryName(home.iso2, locale, home.name);
  const stats = lifeStatsFor(country.iso3);
  const lines = statLines(stats, locale);
  const homeStats = lifeStatsFor(home.iso3);
  const homeLines = statLines(homeStats, locale);
  const cells = lifeMap(stats);
  const homeCells = lifeMap(homeStats);
  const isHome = country.iso3 === home.iso3;
  const economy = economyLines(stats, locale);
  const homeEconomy = new Map(economyLines(homeStats, locale).map((line) => [line.key, line.value]));
  const takeHome = TAKE_HOME_TOOLS[country.iso2];

  async function save() {
    setBusy(true);
    gaEvent("share_click", { test_id: "reincarnation-country", share_surface: "card" });
    try {
      const outcome = await shareCard(locale, name, lines, cells);
      if (outcome) {
        gaEvent("share_completed", { test_id: "reincarnation-country", share_surface: "card", share_outcome: outcome });
      }
    } catch {
      /* 공유 취소 또는 미지원 */
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-4">
      <section className="rounded-2xl border border-border bg-card p-5" aria-labelledby="reincarnation-birth-card reincarnation-birth-name">
        <div className="flex items-center gap-3">
          <CountryFlag iso2={country.iso2} className="h-10 sm:h-12" />
          <div className="min-w-0">
            <p id="reincarnation-birth-card" className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
              {COPY.card[locale]}
            </p>
            <p id="reincarnation-birth-name" className="text-2xl font-bold leading-tight text-balance text-foreground sm:text-3xl">
              {name}
            </p>
          </div>
        </div>
        <div className="mt-3 space-y-1 text-base leading-relaxed text-pretty text-foreground">
          {story(stats, homeStats, name, homeName, isHome, locale).map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
        <dl className="mt-3 grid gap-3 sm:grid-cols-2">
          {lines.map((line, i) => (
            <div key={line.key} className="rounded-xl bg-surface-subtle p-3">
              <dt className="text-xs text-muted-foreground">{COPY[line.key][locale]}</dt>
              <dd className="mt-0.5 text-lg font-bold tabular-nums text-foreground">{line.value ?? COPY.noData[locale]}</dd>
              {line.sub && <dd className="text-xs text-muted-foreground">{line.sub}</dd>}
              {!isHome && homeLines[i]?.value && (
                <dd className="mt-1 text-xs text-muted-foreground">
                  {fill(COPY.homeValue[locale], { home: homeName, v: homeLines[i].value ?? "" })}
                </dd>
              )}
            </div>
          ))}
        </dl>
        <p className="mt-3 text-xs text-muted-foreground">{COPY.cardNote[locale]}</p>
        <button
          type="button"
          onClick={() => void save()}
          disabled={busy}
          className="mt-3 min-h-11 rounded-full border border-border px-4 py-2 text-sm font-semibold text-foreground hover:bg-surface-subtle disabled:opacity-60"
        >
          {COPY.save[locale]}
        </button>
      </section>

      {economy.length > 0 && (
        <section className="rounded-2xl border border-border bg-card p-5" aria-labelledby="reincarnation-economy">
          <h3 id="reincarnation-economy" className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
            {COPY.economy[locale]}
          </h3>
          <dl className="mt-3 grid grid-cols-2 gap-2 sm:gap-3">
            {economy.map((line) => (
              <div key={line.key} className="rounded-xl bg-surface-subtle p-3">
                <dt className="text-xs text-muted-foreground">{COPY[line.key][locale]}</dt>
                <dd className="mt-0.5 text-base font-bold tabular-nums text-foreground sm:text-lg">{line.value}</dd>
                {line.sub && <dd className="text-xs text-muted-foreground">{line.sub}</dd>}
                {!isHome && homeEconomy.get(line.key) && (
                  <dd className="mt-1 text-xs text-muted-foreground">
                    {fill(COPY.homeValue[locale], { home: homeName, v: homeEconomy.get(line.key) ?? "" })}
                  </dd>
                )}
              </div>
            ))}
          </dl>
          {takeHome && (
            <a
              href={`${takeHome}?utm_source=oiyo&utm_medium=reincarnation&utm_campaign=take-home`}
              className="mt-3 inline-flex min-h-11 items-center rounded-full border border-border px-4 py-2 text-sm font-semibold text-foreground hover:bg-surface-subtle"
            >
              {COPY.takeHome[locale]} →
            </a>
          )}
          <p className="mt-3 text-xs text-muted-foreground">{COPY.economyNote[locale]}</p>
        </section>
      )}

      <ReincarnationStages locale={locale} country={country} home={home} />

      <section className="rounded-2xl border border-border bg-card p-5" aria-labelledby="reincarnation-life-map">
        <h3 id="reincarnation-life-map" className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
          {COPY.map[locale]}
        </h3>
        <div className={`mt-3 grid gap-4 ${isHome ? "max-w-xs" : "grid-cols-2"}`}>
          <LifeGrid label={name} summary={summarize(cells, locale)} cells={cells} />
          {!isHome && <LifeGrid label={homeName} summary={summarize(homeCells, locale)} cells={homeCells} />}
        </div>
        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
          {PHASES.map((phase) => (
            <li key={phase} className="flex items-center gap-1.5">
              <span aria-hidden="true" className={`size-3 rounded-sm ${phaseClass(phase)}`} />
              {COPY[phase][locale]} {yearsLabel(stats, cells, phase, locale)}
              {!isHome && ` · ${yearsLabel(homeStats, homeCells, phase, locale)}`}
            </li>
          ))}
        </ul>
        <p className="mt-2 text-xs text-muted-foreground">{COPY.mapNote[locale]}</p>
      </section>

      {sameSecond.length > 0 && (
        <section className="rounded-2xl border border-border bg-card p-5" aria-labelledby="reincarnation-same-second">
          <h3 id="reincarnation-same-second" className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
            {COPY.sameSecond[locale]}
          </h3>
          <ol className="mt-3 grid gap-2 sm:grid-cols-2">
            {sameSecond.map((row, i) => {
              const life = lifeStatsFor(row.iso3).lifeExpectancy;
              return (
                <li key={`${row.iso3}-${i}`}>
                  <button
                    type="button"
                    onClick={() => onSelect(row)}
                    className="flex min-h-11 w-full items-center justify-between gap-2 rounded-xl border border-border px-3 py-2 text-left text-sm hover:bg-surface-subtle"
                  >
                    <span className="flex min-w-0 items-center gap-2 font-semibold text-foreground">
                      <CountryFlag iso2={row.iso2} className="h-3.5" />
                      <span className="truncate">{displayCountryName(row.iso2, locale, row.name)}</span>
                    </span>
                    {life !== undefined && (
                      <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
                        {COPY.lifeExpectancy[locale]} {fill(COPY.years[locale], { n: num(life, locale) })}
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ol>
          <p className="mt-2 text-xs text-muted-foreground">{COPY.sameSecondNote[locale]}</p>
        </section>
      )}

      <p className="text-xs leading-relaxed text-muted-foreground">
        {COPY.source[locale]}: {LIFE_STATS_META.source}
      </p>
    </div>
  );
}
