import { useEffect, useMemo, useState } from "react";
import { BokssiThanks } from "./BokssiThanks";

import { BirthDateField } from "@/components/shared/BirthDateField";
import { gaEvent } from "@/lib/analytics/ga-event";
import { ROLE_EMOJI, getNewYearReportCopy, monthName } from "@/lib/fortune/new-year-report-copy";
import { BRANCH_HANJA, STEM_HANJA, buildNewYearReport } from "@/lib/fortune/new-year-report";
import type { PeriodReading } from "@/lib/fortune/new-year-report";
import type { Locale } from "@/lib/fortune/periodic";

interface Props {
  locale: Locale;
}

const TARGET_YEAR = 2027;
const REPORT_ID = "new-year-2027";
// 2026-12-20 세운 결정: 유료 리포트 취소, 열두 달 모두 무료 공개. 대기 버튼과 출시 알림 링크는 걷어 냈다.

function pillarLabel(p: Pick<PeriodReading, "stem" | "branch">): string {
  return `${STEM_HANJA[p.stem]}${BRANCH_HANJA[p.branch]}`;
}

export default function NewYearReportPreview({ locale }: Props) {
  const copy = getNewYearReportCopy(locale);
  const [birthDate, setBirthDate] = useState("");

  const report = useMemo(() => buildNewYearReport(birthDate, TARGET_YEAR), [birthDate]);

  useEffect(() => {
    if (report) gaEvent("report_preview_view", { report_id: REPORT_ID, locale });
  }, [report, locale]);

  return (
    <div className="space-y-8">
      <div>
        <BirthDateField
          id="new-year-report-birth-date"
          locale={locale}
          label={copy.ui.birthDate}
          value={birthDate}
          onChange={setBirthDate}
          max={new Date().toISOString().slice(0, 10)}
        />
        {!report && <p className="mt-3 text-sm text-muted-foreground">{copy.ui.empty}</p>}
      </div>

      {report && (
        <>
          <section className="border-t-2 border-primary bg-muted/40 px-4 py-5" aria-labelledby="new-year-year">
            <p className="text-sm font-bold text-primary">{pillarLabel(report.year)} · {STEM_HANJA[report.dayMaster]}{BRANCH_HANJA[report.dayBranch]}</p>
            <h2 id="new-year-year" className="mt-1 text-xl font-black">{copy.ui.yearHeading}</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {copy.ui.surface}: <span aria-hidden="true">{ROLE_EMOJI[report.year.stemRole]}</span> {copy.role[report.year.stemRole].label}
            </p>
            <div className="mt-4 space-y-3">
              <p className="leading-relaxed">{copy.role[report.year.stemRole].year}</p>
              <p className="leading-relaxed text-muted-foreground">
                {copy.ui.undercurrent(copy.role[report.year.branchRole].label)}
              </p>
              {report.year.relation !== "none" && (
                <p className="leading-relaxed">{copy.relation[report.year.relation].year}</p>
              )}
            </div>
          </section>

          <section aria-labelledby="new-year-months">
            <h2 id="new-year-months" className="text-xl font-black">{copy.ui.monthsHeading}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{copy.ui.monthsNote}</p>
            <ol className="mt-4 divide-y divide-border border-y border-border">
              {report.months.map((m) => (
                <li key={m.month} className="flex gap-3 py-4">
                  <div className="w-16 shrink-0">
                    <p className="text-base font-black">{monthName(locale, m.month, "short")}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{pillarLabel(m)}</p>
                  </div>
                  <div className="min-w-0 flex-1 space-y-1">
                    <h3 className="text-base font-bold">
                      <span aria-hidden="true">{ROLE_EMOJI[m.stemRole]}</span> {copy.role[m.stemRole].label}
                    </h3>
                    <p className="leading-relaxed">{copy.role[m.stemRole].month}</p>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {copy.ui.undercurrent(copy.role[m.branchRole].label)}
                    </p>
                    {m.relation !== "none" && (
                      <p className="text-sm font-bold leading-relaxed text-primary">{copy.relation[m.relation].month}</p>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <p className="text-sm text-muted-foreground">{copy.ui.disclaimer}</p>
          <BokssiThanks locale={locale} />
        </>
      )}
    </div>
  );
}
