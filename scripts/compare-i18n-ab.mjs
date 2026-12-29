#!/usr/bin/env node
/**
 * OIYO 다국어 문구 A/B 비교 및 6영역 100점 채점표 평가기 (zero-dependency).
 *
 * 왜 있나 (2026-12-28 사용자 요청):
 * "어느 곳에서든 누가 사용하든 퀄리티가 일정하게 나오도록" 하기 위해
 * 정량 게이트(60%) + 정성 채점표(40%)를 결합해 Variant A/B 중 승자를 결정한다.
 * P0 회귀(보간 깨짐·한글 혼입·금지어·오염 키)가 있으면 정성 점수가 높아도 B를 BLOCK 한다.
 *
 * 사용법:
 *   node scripts/compare-i18n-ab.mjs --a <baselineMessagesDir> --b <candidateMessagesDir> [--rubric <scores.json>] [--markdown|--json]
 *   node scripts/compare-i18n-ab.mjs --emit-rubric-template
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { auditMessagesDir, loadPolicy, scoreToGrade } from './audit-i18n-quality.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '..');
const DEFAULT_POLICY = path.join(REPO_ROOT, 'config/i18n-quality-policy.json');

export function computeRubricScore(variantScores, policy) {
  let total = 0;
  const breakdown = {};
  for (const dim of policy.rubric.dimensions) {
    const raw = Number(variantScores?.[dim.id] ?? 0);
    const clamped = Math.max(0, Math.min(100, Number.isFinite(raw) ? raw : 0));
    const weighted = (clamped * dim.weight) / 100;
    breakdown[dim.id] = { raw: clamped, weight: dim.weight, weighted: Number(weighted.toFixed(2)) };
    total += weighted;
  }
  return { total: Number(total.toFixed(2)), breakdown };
}

export function buildRubricTemplate(policy, channel = 'site') {
  const sample = {};
  for (const dim of policy.rubric.dimensions) {
    sample[dim.id] = 75;
  }
  const channelSpec = policy.rubric.channels?.[channel] || policy.rubric.channels?.site || null;
  return {
    meta: {
      reviewer: 'claude|codex|gemini|human',
      channel,
      channelLabel: channelSpec?.label || channel,
      target: 'e.g. saju-daymaster.json GAP',
      evaluatedAt: new Date().toISOString().slice(0, 10),
    },
    mustVisitQuestion: '비슷한 사이트·소셜·게임·도구 대신 반드시 이곳을 방문·재방문해야만 하는 한 줄 이유는 무엇인가요?',
    mustVisitReasonA: '',
    mustVisitReasonB: '',
    mustVisitChecklist: channelSpec?.mustVisitChecklist || [],
    A: { ...sample },
    B: { ...sample },
    notes: '각 항목은 0 / 50 / 75 / 100 앵커 기준으로 채점하세요(config/i18n-quality-policy.json rubric 참고).',
  };
}

export function compareVariants({ dirA, dirB, rubric = null, policy = loadPolicy(), onlyFile = null }) {
  const auditA = auditMessagesDir({ messagesDir: dirA, policy, onlyFile });
  const auditB = auditMessagesDir({ messagesDir: dirB, policy, onlyFile });

  const qW = rubric ? policy.scoring.quantitativeWeight : 1;
  const rW = rubric ? policy.scoring.qualitativeWeight : 0;

  const qualA = rubric ? computeRubricScore(rubric.A, policy) : null;
  const qualB = rubric ? computeRubricScore(rubric.B, policy) : null;

  const finalA = Number((auditA.overallScore * qW + (qualA?.total ?? 0) * rW).toFixed(2));
  const finalB = Number((auditB.overallScore * qW + (qualB?.total ?? 0) * rW).toFixed(2));
  const deltaFinal = Number((finalB - finalA).toFixed(2));
  const deltaP0 = auditB.totalP0 - auditA.totalP0;

  let decision = 'TIE';
  let reason = '동점입니다.';
  if (auditB.totalP0 > auditA.totalP0) {
    decision = 'BLOCKED';
    reason = `Variant B에 P0 회귀가 ${deltaP0}건 증가했습니다.`;
  } else if (deltaFinal > 0.5) {
    decision = 'B';
    reason = `Variant B가 종합 ${deltaFinal}점 우세합니다(P0 변화 ${deltaP0}건).`;
  } else if (deltaFinal < -0.5) {
    decision = 'A';
    reason = `Variant A가 종합 ${Math.abs(deltaFinal)}점 우세합니다.`;
  }

  return {
    decision,
    reason,
    weights: { quantitative: qW, qualitative: rW },
    A: {
      quantitativeScore: auditA.overallScore,
      qualitativeScore: qualA?.total ?? null,
      finalScore: finalA,
      grade: scoreToGrade(finalA, policy.scoring.gradeBands),
      totalP0: auditA.totalP0,
      locales: Object.fromEntries(
        Object.entries(auditA.locales).map(([l, v]) => [l, v.quantitativeScore]),
      ),
    },
    B: {
      quantitativeScore: auditB.overallScore,
      qualitativeScore: qualB?.total ?? null,
      finalScore: finalB,
      grade: scoreToGrade(finalB, policy.scoring.gradeBands),
      totalP0: auditB.totalP0,
      locales: Object.fromEntries(
        Object.entries(auditB.locales).map(([l, v]) => [l, v.quantitativeScore]),
      ),
    },
    delta: {
      quantitative: Number((auditB.overallScore - auditA.overallScore).toFixed(2)),
      qualitative: qualA && qualB ? Number((qualB.total - qualA.total).toFixed(2)) : null,
      final: deltaFinal,
      p0: deltaP0,
    },
  };
}

export function formatComparisonMarkdown(res) {
  const lines = [
    '# OIYO 다국어 A/B 평가 결과',
    '',
    `- **판정**: \`${res.decision}\` — ${res.reason}`,
    `- **가중치**: 정량 ${Math.round(res.weights.quantitative * 100)}% / 정성 채점표 ${Math.round(res.weights.qualitative * 100)}%`,
    '',
    '| 지표 | Variant A (기준) | Variant B (후보) | 변화 (B-A) |',
    '|---|---:|---:|---:|',
    `| 정량 점수 | ${res.A.quantitativeScore} | ${res.B.quantitativeScore} | ${res.delta.quantitative >= 0 ? '+' : ''}${res.delta.quantitative} |`,
    `| 정성 채점표 | ${res.A.qualitativeScore ?? '미입력'} | ${res.B.qualitativeScore ?? '미입력'} | ${res.delta.qualitative === null ? '-' : (res.delta.qualitative >= 0 ? '+' : '') + res.delta.qualitative} |`,
    `| P0 위반 건수 | ${res.A.totalP0} | ${res.B.totalP0} | ${res.delta.p0 >= 0 ? '+' : ''}${res.delta.p0} |`,
    `| **종합 점수 (등급)** | **${res.A.finalScore} (${res.A.grade})** | **${res.B.finalScore} (${res.B.grade})** | **${res.delta.final >= 0 ? '+' : ''}${res.delta.final}** |`,
    '',
    '### 로케일별 정량 점수 변화',
    '',
    '| 로케일 | A | B | 변화 |',
    '|---|---:|---:|---:|',
  ];
  for (const l of Object.keys(res.A.locales)) {
    const a = res.A.locales[l];
    const b = res.B.locales[l];
    const d = b - a;
    lines.push(`| \`${l}\` | ${a} | ${b} | ${d >= 0 ? '+' : ''}${d} |`);
  }
  return lines.join('\n');
}

function parseArgs(argv) {
  const opts = { mode: 'markdown', a: null, b: null, rubric: null, file: null, channel: 'site', policyPath: DEFAULT_POLICY, emitTemplate: false };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--a') opts.a = path.resolve(argv[++i]);
    else if (arg === '--b') opts.b = path.resolve(argv[++i]);
    else if (arg === '--rubric') opts.rubric = path.resolve(argv[++i]);
    else if (arg === '--file') opts.file = argv[++i];
    else if (arg === '--channel') opts.channel = argv[++i];
    else if (arg === '--policy') opts.policyPath = path.resolve(argv[++i]);
    else if (arg === '--json') opts.mode = 'json';
    else if (arg === '--markdown') opts.mode = 'markdown';
    else if (arg === '--emit-rubric-template') opts.emitTemplate = true;
  }
  return opts;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const opts = parseArgs(process.argv.slice(2));
  const policy = loadPolicy(opts.policyPath);
  if (opts.emitTemplate) {
    console.log(JSON.stringify(buildRubricTemplate(policy, opts.channel), null, 2));
    process.exit(0);
  }
  if (!opts.a || !opts.b) {
    console.error('사용법: node scripts/compare-i18n-ab.mjs --a <dirA> --b <dirB> [--rubric <scores.json>] [--json|--markdown]');
    process.exit(1);
  }
  const rubric = opts.rubric ? JSON.parse(fs.readFileSync(opts.rubric, 'utf8')) : null;
  const res = compareVariants({ dirA: opts.a, dirB: opts.b, rubric, policy, onlyFile: opts.file });
  console.log(opts.mode === 'json' ? JSON.stringify(res, null, 2) : formatComparisonMarkdown(res));
  if (res.decision === 'BLOCKED') process.exit(1);
}
