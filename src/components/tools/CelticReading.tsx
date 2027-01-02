"use client";

import { calculateCelticTree } from "@/lib/ontology/celtic/calculator";
import { CELTIC_TREES } from "@/lib/ontology/celtic/types";
import { useProfilePrefill } from "@/lib/user/useProfilePrefill";
import { BirthDateField } from "@/components/shared/BirthDateField";
import CelticWheel from "./celtic/CelticWheel";
import ResultSymbol, { resultSymbolSrc } from "../shared/ResultSymbol";
import ShareResultButton from "../shared/ShareResultButton";

type Lang = "ko" | "en" | "ja" | "zh" | "fr" | "es";
const COPY: Record<
  Lang,
  { birthDate: string; tree: string; heading: string; receipt: string; cycle: string }
> = {
  ko: {
    birthDate: "생년월일",
    tree: "수호 나무",
    heading: "켈트 수호 나무",
    receipt: "계산 근거 보기",
    cycle: "켈트 13수목 주기",
  },
  en: {
    birthDate: "Birth date",
    tree: "Guardian tree",
    heading: "Celtic Guardian Tree",
    receipt: "View calculation basis",
    cycle: "Celtic 13-tree cycle",
  },
  ja: {
    birthDate: "生年月日",
    tree: "守護樹",
    heading: "ケルト守護樹",
    receipt: "計算根拠を見る",
    cycle: "ケルト13樹木周期",
  },
  zh: {
    birthDate: "出生日期",
    tree: "守护树",
    heading: "凯尔特守护树",
    receipt: "查看计算依据",
    cycle: "凯尔特13树周期",
  },
  fr: {
    birthDate: "Date de naissance",
    tree: "Arbre gardien",
    heading: "Arbre gardien celtique",
    receipt: "Voir la base du calcul",
    cycle: "Cycle celtique des 13 arbres",
  },
  es: {
    birthDate: "Fecha de nacimiento",
    tree: "Árbol guardián",
    heading: "Árbol guardián celta",
    receipt: "Ver base del cálculo",
    cycle: "Ciclo celta de 13 árboles",
  },
};

export default function CelticReading({ locale = "ko" }: { locale?: string }) {
  const lang = (["ko", "en", "ja", "zh", "fr", "es"].includes(locale) ? locale : "en") as Lang;
  const t = COPY[lang];
  const { parsed } = useProfilePrefill();

  if (!parsed) {
    return (
      <section className="rounded-2xl border border-border bg-card p-6">
        <BirthDateField
          id="celtic-birth-date"
          locale={locale}
          label={t.birthDate}
          value=""
          onChange={() => {}}
          className="w-full"
        />
      </section>
    );
  }

  const local = new Date(
    parsed.year,
    parsed.month - 1,
    parsed.day,
    parsed.hour ?? 12,
    parsed.minute ?? 0,
  );
  const result = calculateCelticTree(local);
  const myIndex = CELTIC_TREES.findIndex((sign) => sign.id === result.id);

  return (
    <section className="space-y-5 rounded-2xl border border-border bg-card p-6 text-cjk">
      {/* Hero */}
      <div className="flex items-center gap-4">
        <ResultSymbol id="celtic-inspired" alt="" className="h-14 w-14 shrink-0" />
        <div className="min-w-0">
          <p className="text-xs font-medium text-primary">{t.heading}</p>
          <p className="text-xl font-semibold tracking-tight text-foreground">
            {t.tree} · {result.name}
          </p>
          <p className="text-xs text-muted-foreground">
            {result.ogham} · {result.celticName}
          </p>
        </div>
      </div>

      {/* Visual: 13-tree compass wheel */}
      <div className="py-1">
        <CelticWheel locale={lang} total={CELTIC_TREES.length} myIndex={myIndex} />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
        <ShareResultButton
          locale={lang}
          heading={t.heading}
          resultTitle={`${t.tree} · ${result.name}`}
          description={`${result.ogham} · ${result.celticName}`}
          symbolSrc={resultSymbolSrc("celtic-inspired")}
          analyticsId="celtic-reading"
        />
      </div>

      {/* Receipt Layer */}
      <details className="border-t border-border pt-3 text-xs text-muted-foreground">
        <summary className="cursor-pointer font-medium text-foreground">{t.receipt}</summary>
        <dl className="mt-2 space-y-1 font-mono tabular-nums">
          <div>{`TREE: ${result.id} (${result.celticName})`}</div>
          <div>{`OGHAM: ${result.ogham}`}</div>
          <div>{`INDEX: ${myIndex + 1} / ${CELTIC_TREES.length}`}</div>
          <div>{`CYCLE: ${t.cycle}`}</div>
        </dl>
      </details>
    </section>
  );
}
