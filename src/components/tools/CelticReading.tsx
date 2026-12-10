"use client";

import { calculateCelticTree } from "@/lib/ontology/celtic/calculator";
import { CELTIC_TREES } from "@/lib/ontology/celtic/types";
import { useProfilePrefill } from "@/lib/user/useProfilePrefill";
import { BirthDateField } from "@/components/shared/BirthDateField";
import CelticWheel from "./celtic/CelticWheel";
import ResultSymbol, { resultSymbolSrc } from "../shared/ResultSymbol";
import ShareResultButton from "../shared/ShareResultButton";
import { celticTreeName } from "@/lib/symbolic-tradition/symbol-names";
import FunTypeCards from "../shared/FunTypeCards";
import { CELTIC_TREE_FUN, funSystemName, pickFunCard } from "../../lib/fun-type-cards";

type Lang = "ko" | "en" | "ja" | "zh" | "fr" | "es";
const COPY: Record<Lang, { birthDate: string; tree: string; heading: string }> = {
  ko: { birthDate: "생년월일", tree: "수호 나무", heading: "켈트 수호 나무" },
  en: { birthDate: "Birth date", tree: "Guardian tree", heading: "Celtic Guardian Tree" },
  ja: { birthDate: "生年月日", tree: "守護樹", heading: "ケルト守護樹" },
  zh: { birthDate: "出生日期", tree: "守护树", heading: "凯尔特守护树" },
  fr: { birthDate: "Date de naissance", tree: "Arbre gardien", heading: "Arbre gardien celtique" },
  es: { birthDate: "Fecha de nacimiento", tree: "Árbol guardián", heading: "Árbol guardián celta" },
};

export default function CelticReading({ locale = "ko" }: { locale?: string }) {
  const lang = (["ko", "en", "ja", "zh", "fr", "es"].includes(locale) ? locale : "en") as Lang;
  const t = COPY[lang];
  const { parsed } = useProfilePrefill();

  if (!parsed) {
    return (
      <div className="rounded-2xl bg-emerald-50 p-5">
        <BirthDateField id="celtic-birth-date" locale={locale} label={t.birthDate} value="" onChange={() => {}} className="w-full" />
      </div>
    );
  }

  const local = new Date(parsed.year, parsed.month - 1, parsed.day, parsed.hour ?? 12, parsed.minute ?? 0);
  const result = calculateCelticTree(local);

  return (
    <div className="rounded-2xl bg-emerald-50 p-5">
      <div className="flex items-center gap-3">
        <ResultSymbol id="celtic-inspired" alt="" className="h-16 w-16 shrink-0" />
        <p className="text-sm font-black text-emerald-950">{t.tree} · {result.name}</p>
      </div>
      <p className="mt-2 text-sm text-emerald-800">{result.ogham} · {result.celticName}</p>
      <CelticWheel
        locale={lang}
        total={CELTIC_TREES.length}
        myIndex={CELTIC_TREES.findIndex((sign) => sign.id === result.id)}
      />
      <div className="mt-4">
        <FunTypeCards
          locale={lang}
          card={pickFunCard(CELTIC_TREE_FUN, result.id, lang)}
          systemName={funSystemName("celtic", lang)}
          resultName={`${t.tree} · ${celticTreeName(result.id, lang)}`}
          facts={[`${result.ogham} · ${result.celticName}`]}
          pageUrl={`https://oiyo.net/${lang}/celtic/reading/`}
          analyticsId="celtic-reading"
        />
      </div>
      <div className="mt-4">
        <ShareResultButton
          locale={lang}
          heading={t.heading}
          resultTitle={`${t.tree} · ${result.name}`}
          description={`${result.ogham} · ${result.celticName}`}
          symbolSrc={resultSymbolSrc("celtic-inspired")}
          analyticsId="celtic-reading"
        />
      </div>
    </div>
  );
}
