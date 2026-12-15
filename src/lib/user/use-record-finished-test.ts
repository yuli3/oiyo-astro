import { useEffect, useRef } from "react";
import { markResultAwaitingLabel, recordTestResult, type StoredTestResultKind } from "./test-results";
import { SCREENING_TEST_IDS } from "../particles/policy";

export function useRecordFinishedTest(opts: {
  testId: string;
  title: string;
  finished: boolean;
  resultLabel?: string;
  result?: unknown;
  locale?: string;
  kind?: StoredTestResultKind;
}) {
  const wrote = useRef(false);
  useEffect(() => {
    if (!opts.finished || wrote.current || !opts.testId) return;
    wrote.current = true;
    const entry = recordTestResult({
      kind: opts.kind ?? "psychometric",
      testId: opts.testId,
      title: opts.title,
      resultLabel: opts.resultLabel || "done",
      result: opts.result,
      locale: opts.locale,
    });
    // No label given: let the result screen's share button name it (see
    // offerResultLabel). Screening results stay "done" — a symptom level
    // shouldn't surface on the map or a shareable year-end card.
    if (entry && !opts.resultLabel && !SCREENING_TEST_IDS.has(opts.testId)) markResultAwaitingLabel(entry.id);
  }, [opts.finished, opts.testId, opts.title, opts.resultLabel, opts.result, opts.locale, opts.kind]);
}
