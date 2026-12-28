// 입춘 기준 띠와 설 기준 띠가 다른 생일에만 붙이는 한 줄. 신년 모음·기간별 운세·띠 페이지가 같이 쓴다.
import { ANIMAL_NAMES } from "@/lib/fortune/zodiac-names";

type Locale = keyof typeof ANIMAL_NAMES;

const NOTE: Record<Locale, (shown: string, lunar: string) => string> = {
  ko: (a, b) => `입춘 기준으로 ${a}예요. 설 기준으로 보는 곳에서는 ${b}로 나와요.`,
  en: (a, b) => `${a} counting from Lichun, the start of spring. Counting from Lunar New Year, it is ${b}.`,
  ja: (a, b) => `立春基準で${a}です。旧正月基準では${b}になります。`,
  zh: (a, b) => `按立春算属${a}，按春节算属${b}。`,
  fr: (a, b) => `${a} en comptant depuis Lichun, le début du printemps. Depuis le Nouvel An lunaire : ${b}.`,
  es: (a, b) => `${a} contando desde Lichun, el inicio de la primavera. Desde el Año Nuevo lunar: ${b}.`,
};

export function animalSplitNote(locale: Locale, animal: number, lunarAnimal: number | null): string | null {
  if (lunarAnimal === null) return null;
  const names = ANIMAL_NAMES[locale];
  return NOTE[locale](names[animal], names[lunarAnimal]);
}
