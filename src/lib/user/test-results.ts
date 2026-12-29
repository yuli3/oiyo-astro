export type StoredTestResultKind =
  | 'psychometric'
  | 'mystic'
  | 'ontology'
  | 'fortune'
  | 'preference'
  | 'skill'
  | 'other';

export interface StoredTestResultInput {
  kind: StoredTestResultKind;
  testId: string;
  title: string;
  resultLabel: string;
  inputs?: unknown;
  result?: unknown;
  locale?: string;
  sourcePath?: string;
}

export interface StoredTestResult extends StoredTestResultInput {
  createdAt: string;
  id: string;
}

// The entry this page load wrote last (null on a shared-result view).
let lastRecordedThisPage: StoredTestResult | null = null;

/** The result this page load recorded, with any label added since. */
export function getResultRecordedThisPage(): StoredTestResult | null {
  if (!lastRecordedThisPage) return null;
  const id = lastRecordedThisPage.id;
  return listStoredTestResults().find((entry) => entry.id === id) ?? lastRecordedThisPage;
}

export const OIYO_TEST_RESULTS_STORAGE_KEY = 'oiyo:test-results:v1';
export const OIYO_TEST_RESULTS_UPDATED_EVENT = 'oiyo:test-results-updated';
const MAX_RESULTS = 200;

function safeArray(value: unknown): StoredTestResult[] {
  return Array.isArray(value) ? value.filter((item): item is StoredTestResult => Boolean(item && typeof item === 'object' && 'id' in item)) : [];
}

export function listStoredTestResults(): StoredTestResult[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(OIYO_TEST_RESULTS_STORAGE_KEY);
    if (!raw) return [];
    return safeArray(JSON.parse(raw));
  } catch {
    return [];
  }
}

export function recordTestResult(input: StoredTestResultInput): StoredTestResult | null {
  if (typeof window === 'undefined') return null;
  try {
    const createdAt = new Date().toISOString();
    const id = `${input.testId}:${createdAt}`;
    const entry: StoredTestResult = { ...input, createdAt, id };
    lastRecordedThisPage = entry;
    const next = [entry, ...listStoredTestResults()].slice(0, MAX_RESULTS);
    window.localStorage.setItem(OIYO_TEST_RESULTS_STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new CustomEvent(OIYO_TEST_RESULTS_UPDATED_EVENT, { detail: entry }));
    return entry;
  } catch {
    return null;
  }
}

export function removeStoredTestInputs(testId: string): number {
  if (typeof window === 'undefined') return 0;
  try {
    const results = listStoredTestResults();
    let removed = 0;
    const next = results.map((entry) => {
      if (entry.testId !== testId || !Object.prototype.hasOwnProperty.call(entry, 'inputs')) return entry;
      const { inputs: _inputs, ...sanitized } = entry;
      removed += 1;
      return sanitized;
    });
    if (removed === 0) return 0;
    window.localStorage.setItem(OIYO_TEST_RESULTS_STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new CustomEvent(OIYO_TEST_RESULTS_UPDATED_EVENT));
    return removed;
  } catch {
    return 0;
  }
}

export function clearStoredTestResults() {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(OIYO_TEST_RESULTS_STORAGE_KEY);
    window.dispatchEvent(new CustomEvent(OIYO_TEST_RESULTS_UPDATED_EVENT));
  } catch {
    // Ignore storage failures.
  }
}

// 2026-12-15: 118 of 120 useRecordFinishedTest callers never passed a
// resultLabel, so 나의 지도 and the year-end card showed "done" instead of
// "INFP". Rather than touch every test, the result's own share button —
// mounted on the result screen of ~116 tests with the exact result name as
// `resultTitle` — names the entry this page load just wrote. Pairing is
// page-load scoped on purpose: a shared result link opened later never
// relabels an older entry. Effects run child-first, so either side may arrive
// first; whichever comes second completes the pair.
let pendingEntryId: string | null = null;
let offeredTitle: string | null = null;
let offeredContext: { heading?: string; sourcePath?: string } = {};

function pairPendingLabel() {
  if (!pendingEntryId || !offeredTitle) return;
  const entryId = pendingEntryId;
  const label = offeredTitle.trim().slice(0, 80);
  pendingEntryId = null;
  if (!label) return;
  try {
    const results = listStoredTestResults();
    let changed = false;
    const next = results.map((entry) => {
      if (entry.id !== entryId || entry.resultLabel !== 'done') return entry;
      changed = true;
      // Many callers store the component name as title (TciPersonalityTest);
      // the result screen knows the human title and the page it lives on.
      const heading = offeredContext.heading?.trim().slice(0, 80);
      const title = heading && /^[A-Z][A-Za-z0-9]+$/.test(entry.title) ? heading : entry.title;
      return { ...entry, resultLabel: label, title, sourcePath: entry.sourcePath ?? offeredContext.sourcePath };
    });
    if (!changed) return;
    window.localStorage.setItem(OIYO_TEST_RESULTS_STORAGE_KEY, JSON.stringify(next));
    // No detail: BirthSavedToast reads detail as "new result" and already showed it.
    window.dispatchEvent(new CustomEvent(OIYO_TEST_RESULTS_UPDATED_EVENT));
  } catch {
    // Ignore storage failures; the entry keeps "done".
  }
}

/** Called by useRecordFinishedTest when it stored a result without a label. */
export function markResultAwaitingLabel(entryId: string) {
  if (typeof window === 'undefined') return;
  pendingEntryId = entryId;
  pairPendingLabel();
}

/** Called by the result screen with the result's display name. */
export function offerResultLabel(title: string, context: { heading?: string; sourcePath?: string } = {}) {
  if (typeof window === 'undefined') return;
  offeredTitle = title;
  offeredContext = context;
  pairPendingLabel();
}

/** Test-only: forget page-load pairing state. */
export function resetResultLabelPairing() {
  pendingEntryId = null;
  offeredTitle = null;
  offeredContext = {};
  lastRecordedThisPage = null;
}
