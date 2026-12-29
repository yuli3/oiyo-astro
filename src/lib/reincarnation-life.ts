import stats from "../data/reincarnation-life-stats.json";
import { pickMany, type ReincarnationCountry } from "./reincarnation";

/**
 * 환생 뒤 "어떤 삶인가"를 나라 평균 통계로 보여 주는 순수 함수들.
 *
 * 2026-10-13 세운 요청(1in8b.life 참고 1차 묶음): 같은 1초에 태어난 4명, 탄생 카드,
 * 인생 지도 100칸. 시뮬레이션이 아니라 나라 평균을 그대로 그린 그림이다. 개인의 삶을
 * 예측한다고 읽히지 않게 화면 문구도 "평균"이라고 말한다.
 */

export interface LifeStats {
  /** 출생 시 기대수명(년). */
  lifeExpectancy?: number;
  /** 5세 전 사망 비율(%). */
  childMortality?: number;
  /** 15–64세 평균 교육 연수(년). */
  schooling?: number;
  /** 하루 소득·소비 중간값(2021 PPP 달러). */
  dailyIncome?: number;
  /** dailyIncome을 조사한 해. 나라마다 다르다. */
  dailyIncomeYear?: number;
  /** 인터넷 사용자 비율(%). */
  internet?: number;
  // 2026-12-29 세운: 세율·복지·직업·소득·생활수준·영양. 아래는 "나라 살림" 칸에만 쓰고, 값이 없으면 칸을 숨긴다.
  /** 사회보험료를 포함한 세금이 GDP에서 차지하는 몫(%). */
  taxRevenue?: number;
  /** taxRevenue를 잰 해. 나라마다 다르다. */
  taxRevenueYear?: number;
  /** 공공 사회복지 지출 % of GDP(OECD 나라만). */
  socialSpending?: number;
  /** 사회보장·노동 프로그램 혜택을 받는 인구 %(세계은행 ASPIRE, 주로 중·저소득국). */
  socialProtection?: number;
  /** 자영업·무급 가족 일처럼 고용 계약 없는 일자리 %. */
  vulnerableJobs?: number;
  /** 농업에서 일하는 사람 %. */
  farmJobs?: number;
  /** 1인당 국민소득(구매력 기준 국제 달러). */
  incomePerPerson?: number;
  /** 기본 위생시설(깨끗한 화장실)을 쓰는 인구 %. */
  sanitation?: number;
  /** 전기를 쓰는 인구 %. */
  electricity?: number;
  /** 하루 1인 열량 공급(kcal). */
  calories?: number;
  /** 영양부족 인구 %. 2.5는 "2.5% 미만"을 뜻하는 바닥값. */
  undernourished?: number;
  /** 일하는 사람 1명의 1년 노동 시간. */
  workHours?: number;
  /** 삶 만족 점수(0~10, 세계행복보고서). */
  happiness?: number;
}

export type LifeStatKey = Exclude<keyof LifeStats, "dailyIncomeYear" | "taxRevenueYear">;

/** 월급 실수령액·소득세 계산기가 있는 나라(iso2 → tools.oiyo.net 주소). */
export const TAKE_HOME_TOOLS: Record<string, string> = {
  KR: "https://tools.oiyo.net/ko/salary-calculator/",
  US: "https://tools.oiyo.net/en/us-take-home-pay-calculator-2026/",
  GB: "https://tools.oiyo.net/en/uk-take-home-pay-calculator-2026/",
  CA: "https://tools.oiyo.net/en/canada-take-home-pay-calculator-2026/",
  AU: "https://tools.oiyo.net/en/australia-take-home-pay-calculator-2026-27/",
  SG: "https://tools.oiyo.net/en/singapore-income-tax-calculator/",
  JP: "https://tools.oiyo.net/ja/japan-salary-calculator/",
  CN: "https://tools.oiyo.net/zh/china-salary-calculator/",
  TW: "https://tools.oiyo.net/zh/taiwan-salary-calculator/",
  FR: "https://tools.oiyo.net/fr/france-salary-calculator/",
  ES: "https://tools.oiyo.net/es/spain-salary-calculator/",
  DE: "https://tools.oiyo.net/de/einkommensteuer-rechner-2026/",
};
export const LIFE_STAT_KEYS: LifeStatKey[] = ["lifeExpectancy", "childMortality", "schooling", "dailyIncome", "internet"];

type StatsFile = {
  source: string;
  asOf: string;
  years: Partial<Record<LifeStatKey, string>>;
  countries: Record<string, LifeStats>;
};

const FILE = stats as StatsFile;

export const LIFE_STATS_META = { source: FILE.source, asOf: FILE.asOf, years: FILE.years };

export function lifeStatsFor(iso3: string): LifeStats {
  return FILE.countries[iso3] ?? {};
}

/** 같은 1초에 함께 태어난 다른 아기들. 출생 비중으로 뽑는다(인구 기준이 아니다). */
export const SAME_SECOND_COUNT = 4;
export function sameSecondBirths(random = Math.random): ReincarnationCountry[] {
  return pickMany("births", SAME_SECOND_COUNT, random);
}

export type LifePhase = "early" | "school" | "work" | "later" | "beyond";

export const LIFE_MAP_YEARS = 100;
const SCHOOL_START = 6;
const RETIRE_AGE = 65;

/**
 * 인생 지도 100칸(1칸 = 1년). 나라 평균으로만 나눈다.
 * - early: 학교 가기 전(0–5세)
 * - school: 6세부터 평균 교육 연수만큼
 * - work: 학교 뒤부터 65세 또는 기대수명 중 먼저 오는 때까지
 * - later: 65세부터 기대수명까지
 * - beyond: 기대수명 뒤(평균적으로는 살지 못하는 해)
 * 통계가 없으면 칸을 나누지 않고 전부 null로 돌려준다.
 */
export function lifeMap(row: LifeStats): (LifePhase | null)[] {
  const life = row.lifeExpectancy;
  if (life === undefined || !Number.isFinite(life) || life <= 0) return Array(LIFE_MAP_YEARS).fill(null);
  const lifeYears = Math.min(LIFE_MAP_YEARS, Math.round(life));
  const schoolEnd = row.schooling !== undefined && Number.isFinite(row.schooling)
    ? SCHOOL_START + Math.round(Math.max(0, row.schooling))
    : SCHOOL_START;
  return Array.from({ length: LIFE_MAP_YEARS }, (_, age) => {
    if (age >= lifeYears) return "beyond";
    if (age < SCHOOL_START) return "early";
    if (age < schoolEnd) return "school";
    if (age < RETIRE_AGE) return "work";
    return "later";
  });
}

export function phaseYears(map: (LifePhase | null)[], phase: LifePhase): number {
  return map.filter((cell) => cell === phase).length;
}

/** 5세 전 사망률(%)을 "아이 N명 중 1명"으로 바꾼다. 0이나 결측이면 null. */
export function oneInChildren(childMortality: number | undefined): number | null {
  if (childMortality === undefined || !Number.isFinite(childMortality) || childMortality <= 0) return null;
  return Math.max(1, Math.round(100 / childMortality));
}
