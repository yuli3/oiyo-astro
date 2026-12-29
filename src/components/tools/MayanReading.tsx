"use client";

import { calculateMayanKin } from "@/lib/ontology/mayan/calculator";
import { useProfilePrefill } from "@/lib/user/useProfilePrefill";
import { BirthDateField } from "@/components/shared/BirthDateField";
import ResultSymbol, { resultSymbolSrc } from "@/components/shared/ResultSymbol";
import ShareResultButton from "@/components/shared/ShareResultButton";
import FunTypeCards from "@/components/shared/FunTypeCards";
import { MAYAN_SEAL_FUN, funSystemName, pickFunCard } from "@/lib/fun-type-cards";
import { mayanSealName, mayanToneName } from "@/lib/symbolic-tradition/symbol-names";

type Lang = "ko" | "en" | "ja" | "zh" | "fr" | "es";
const COPY: Record<Lang, { birthDate: string; kin: string; tone: string; heading: string }> = {
  ko: { birthDate: "생년월일", kin: "킨", tone: "은하의 톤", heading: "마야 킨 리딩" },
  en: { birthDate: "Birth date", kin: "Kin", tone: "Galactic tone", heading: "Mayan Kin Reading" },
  ja: { birthDate: "生年月日", kin: "KIN", tone: "銀河の音", heading: "マヤ KIN リーディング" },
  zh: { birthDate: "出生日期", kin: "KIN", tone: "银河音调", heading: "玛雅 KIN 解读" },
  fr: { birthDate: "Date de naissance", kin: "Kin", tone: "Ton galactique", heading: "Lecture Kin Maya" },
  es: { birthDate: "Fecha de nacimiento", kin: "Kin", tone: "Tono galáctico", heading: "Lectura Kin Maya" },
};

export default function MayanReading({ locale = "ko" }: { locale?: string }) {
  const lang = (["ko", "en", "ja", "zh", "fr", "es"].includes(locale) ? locale : "en") as Lang;
  const t = COPY[lang];
  const { parsed } = useProfilePrefill();

  if (!parsed) {
    return (
      <div className="rounded-2xl bg-amber-50 p-5">
        <BirthDateField id="mayan-birth-date" locale={locale} label={t.birthDate} value="" onChange={() => {}} className="w-full" />
      </div>
    );
  }

  const local = new Date(parsed.year, parsed.month - 1, parsed.day, parsed.hour ?? 12, parsed.minute ?? 0);
  const result = calculateMayanKin(local);
  if (!result) return null;
  // 계산기의 kinName 은 영어 한 벌뿐이라(ko 도 영어) 여섯 언어 인장·음조 이름으로 짓는다.
  // 윤일(Hunab Ku, kin 0)은 인장·음조가 없어 그 이름을 그대로 쓴다.
  const kinName = result.kinNumber > 0
    ? `${mayanSealName(result.seal.id, lang)} · ${mayanToneName(result.tone.number, lang)}`
    : (lang === "ko" ? result.kinName?.ko : result.kinName?.en) ?? "Hunab Ku";

  return (
    <div className="rounded-2xl bg-amber-50 p-5">
      <div className="flex items-center gap-3">
        <ResultSymbol id="maya-inspired" alt="" className="h-16 w-16 shrink-0" />
        <p className="text-sm font-black text-amber-950">{t.kin} {result.kinNumber} · {kinName}</p>
      </div>
      <p className="mt-2 text-sm text-amber-800">{t.tone} {result.tone.number} · {result.seal.mayanName}</p>
      {result.kinNumber > 0 && (
        <div className="mt-4">
          <FunTypeCards
            locale={lang}
            card={pickFunCard(MAYAN_SEAL_FUN, String(result.seal.id), lang)}
            systemName={funSystemName("mayan", lang)}
            resultName={`${t.kin} ${result.kinNumber} · ${kinName}`}
            facts={[`${t.tone}: ${result.tone.number}`]}
            pageUrl={`https://oiyo.net/${lang}/mayan/reading/`}
            analyticsId="mayan-reading"
          />
        </div>
      )}
      <div className="mt-4">
        <ShareResultButton
          locale={lang}
          heading={t.heading}
          resultTitle={`${t.kin} ${result.kinNumber} · ${kinName}`}
          description={`${t.tone} ${result.tone.number} · ${result.seal.mayanName}`}
          symbolSrc={resultSymbolSrc("maya-inspired")}
          analyticsId="mayan-reading"
        />
      </div>
    </div>
  );
}
