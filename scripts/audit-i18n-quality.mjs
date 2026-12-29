#!/usr/bin/env node
/**
 * OIYO 다국어(6개 언어) 메시지 품질 정량 감사 스크립트 (zero-dependency).
 *
 * 왜 있나 (2026-12-28 감사): 키 정합성(key parity)만 통과하면
 * 사주 오역(목재/잔액 조언), 달 위상 오역(왁싱/Depilación/Fartage),
 * 보간 깨짐({점수}/{tipo}/{wing} 누락), 일본어 내 한글 혼입이 그대로 배포됐다.
 * 이 스크립트는 어느 런타임·CI에서든 동일한 기준으로 정량 점수와 P0 차단을 수행한다.
 *
 * 사용법:
 *   node scripts/audit-i18n-quality.mjs --check          # P0 위반 시 exit 1
 *   node scripts/audit-i18n-quality.mjs --markdown       # 마크다운 리포트 출력
 *   node scripts/audit-i18n-quality.mjs --json           # JSON 지표 출력
 *   node scripts/audit-i18n-quality.mjs --file saju.json # 특정 파일만 점검
 *   node scripts/audit-i18n-quality.mjs --messages-dir <path>
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '..');
const DEFAULT_POLICY = path.join(REPO_ROOT, 'config/i18n-quality-policy.json');
const DEFAULT_MESSAGES = path.join(REPO_ROOT, 'src/i18n/messages');

const HANGUL_RE = /[\uac00-\ud7a3\u3131-\u318e]/;
const PLACEHOLDER_RE = /\{[^}\s]+\}/g;
const HAMNIDA_RE = /(합니다|습니다|입니다|됩니다|집니다|옵니다|십니다)[.!?]?$/;
const HAEYO_RE = /(해요|예요|이에요|어요|아요|세요|돼요|네요|거예요|군요|죠)[.!?]?$/;

export function flattenObject(obj, prefix = '', out = {}) {
  if (Array.isArray(obj)) {
    obj.forEach((v, i) => flattenObject(v, `${prefix}[${i}]`, out));
  } else if (obj && typeof obj === 'object') {
    for (const [k, v] of Object.entries(obj)) {
      const next = prefix ? `${prefix}.${k}` : k;
      if (v && typeof v === 'object') {
        flattenObject(v, next, out);
      } else {
        out[next] = v;
      }
    }
  } else {
    out[prefix] = obj;
  }
  return out;
}

export function extractPlaceholders(str) {
  if (typeof str !== 'string') return [];
  const matches = str.match(PLACEHOLDER_RE);
  return matches ? [...matches].sort() : [];
}

export function isPollutedKey(rawKey) {
  if (rawKey.trim() === '') return true;
  if (rawKey === '_' || rawKey === '-' || rawKey === '.') return true;
  if (rawKey.startsWith('@/')) return true;
  return false;
}

export function collectPollutedKeys(obj, file, prefix = '', out = []) {
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return out;
  for (const [k, v] of Object.entries(obj)) {
    const kp = prefix ? `${prefix}.${k}` : k;
    if (isPollutedKey(k)) {
      out.push({ file, key: kp, value: typeof v === 'string' ? v.slice(0, 60) : typeof v });
    }
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      collectPollutedKeys(v, file, kp, out);
    }
  }
  return out;
}

export function scoreToGrade(score, bands) {
  if (score >= bands['A+']) return 'A+';
  if (score >= bands.A) return 'A';
  if (score >= bands.B) return 'B';
  if (score >= bands.C) return 'C';
  return 'F';
}

export function loadPolicy(policyPath = DEFAULT_POLICY) {
  return JSON.parse(fs.readFileSync(policyPath, 'utf8'));
}

export function auditMessagesDir({ messagesDir = DEFAULT_MESSAGES, policy = loadPolicy(), onlyFile = null } = {}) {
  const locales = policy.locales;
  const pivot = policy.pivotLocale || 'en';
  const allowedTerms = new Set(policy.allowedEnglishTerms.map((t) => t.toLowerCase()));
  const allowedKeys = new Set(policy.allowedExactIdenticalKeys || []);
  const allowedHangulProperNouns = policy.allowedHangulProperNouns || [];

  const pivotDir = path.join(messagesDir, pivot);
  const allFiles = fs
    .readdirSync(pivotDir)
    .filter((f) => f.endsWith('.json'))
    .filter((f) => (!onlyFile ? true : f === onlyFile))
    .sort();

  const perLocale = {};
  for (const l of locales) {
    perLocale[l] = {
      locale: l,
      totalKeys: 0,
      missingKeys: [],
      extraKeys: [],
      placeholderMismatches: [],
      scriptLeaks: [],
      blocklistHits: [],
      pollutedKeys: [],
      untranslatedEnglish: [],
      registerStats: l === 'ko' ? { haeyo: 0, hamnida: 0, otherSentence: 0 } : null,
      avgLengthRatioVsPivot: 0,
      lengthSamples: 0,
      lengthRatioSum: 0,
      quantitativeScore: 100,
      grade: 'A+',
    };
  }

  for (const file of allFiles) {
    const parsed = {};
    const flat = {};
    for (const l of locales) {
      const fp = path.join(messagesDir, l, file);
      if (!fs.existsSync(fp)) {
        parsed[l] = {};
        flat[l] = {};
        continue;
      }
      parsed[l] = JSON.parse(fs.readFileSync(fp, 'utf8'));
      flat[l] = flattenObject(parsed[l]);
      perLocale[l].totalKeys += Object.keys(flat[l]).length;
      perLocale[l].pollutedKeys.push(...collectPollutedKeys(parsed[l], file));
    }

    const pivotFlat = flat[pivot];
    const pivotKeys = Object.keys(pivotFlat);

    for (const l of locales) {
      const locFlat = flat[l];
      const stats = perLocale[l];

      if (l !== pivot) {
        for (const k of pivotKeys) {
          if (!(k in locFlat)) stats.missingKeys.push({ file, key: k });
        }
        for (const k of Object.keys(locFlat)) {
          if (!(k in pivotFlat)) stats.extraKeys.push({ file, key: k });
        }
      }

      const rules = (policy.blocklist[l] || []).filter(
        (r) => r.files.includes('*') || r.files.includes(file),
      );
      const isExemptRegister = (policy.koreanRegister?.exemptFiles || []).includes(file);

      for (const [k, val] of Object.entries(locFlat)) {
        if (typeof val !== 'string') continue;

        const pivotVal = pivotFlat[k];
        if (l !== pivot && typeof pivotVal === 'string') {
          const pPh = extractPlaceholders(pivotVal);
          const lPh = extractPlaceholders(val);
          if (JSON.stringify(pPh) !== JSON.stringify(lPh)) {
            stats.placeholderMismatches.push({
              file,
              key: k,
              expected: pPh,
              actual: lPh,
              value: val.slice(0, 80),
            });
          }

          if (pivotVal.length >= 10 && val.length > 0) {
            stats.lengthRatioSum += val.length / pivotVal.length;
            stats.lengthSamples += 1;
          }

          const qualifiedKey = `${file.replace(/\.json$/, '')}.${k}`;
          if (
            val === pivotVal &&
            val.trim().length > 2 &&
            !allowedTerms.has(val.trim().toLowerCase()) &&
            !allowedKeys.has(qualifiedKey) &&
            !/^[\d\s\W_A-Z]+$/.test(val.trim()) &&
            !/^(https?:\/\/|mailto:)/i.test(val.trim())
          ) {
            // Flag likely untranslated multi-word strings strongly; single words are tracked as info.
            const words = val.trim().split(/\s+/).length;
            if (words >= 2 || ['ko', 'ja', 'zh'].includes(l)) {
              stats.untranslatedEnglish.push({ file, key: k, value: val.slice(0, 80) });
            }
          }
        }

        if (l !== 'ko') {
          let stripped = val;
          for (const noun of allowedHangulProperNouns) {
            stripped = stripped.split(noun).join('');
          }
          if (HANGUL_RE.test(stripped)) {
            stats.scriptLeaks.push({ file, key: k, value: val.slice(0, 80) });
          }
        }

        for (const rule of rules) {
          if (val.includes(rule.term)) {
            stats.blocklistHits.push({
              file,
              key: k,
              term: rule.term,
              suggested: rule.suggested,
              reason: rule.reason,
              value: val.slice(0, 80),
            });
          }
        }

        if (l === 'ko' && !isExemptRegister && val.length >= 10 && /[.!?]$/.test(val.trim())) {
          if (HAEYO_RE.test(val.trim())) stats.registerStats.haeyo += 1;
          else if (HAMNIDA_RE.test(val.trim())) stats.registerStats.hamnida += 1;
          else stats.registerStats.otherSentence += 1;
        }
      }
    }
  }

  let totalP0 = 0;
  let scoreSum = 0;
  for (const l of locales) {
    const s = perLocale[l];
    s.avgLengthRatioVsPivot = s.lengthSamples ? Number((s.lengthRatioSum / s.lengthSamples).toFixed(2)) : 1;
    delete s.lengthSamples;
    delete s.lengthRatioSum;

    const p0Count =
      s.placeholderMismatches.length +
      s.scriptLeaks.length +
      s.blocklistHits.length +
      s.pollutedKeys.length;
    totalP0 += p0Count;

    let score = 100;
    score -= Math.min(35, s.placeholderMismatches.length * 10);
    score -= Math.min(25, s.scriptLeaks.length * 15);
    score -= Math.min(30, s.blocklistHits.length * 5);
    score -= Math.min(15, s.pollutedKeys.length * 2);
    score -= Math.min(15, (s.missingKeys.length + s.extraKeys.length) * 1);
    score -= Math.min(15, s.untranslatedEnglish.length * 2);

    s.quantitativeScore = Math.max(0, Math.round(score));
    s.grade = scoreToGrade(s.quantitativeScore, policy.scoring.gradeBands);
    s.p0Count = p0Count;
    scoreSum += s.quantitativeScore;
  }

  const overallScore = Number((scoreSum / locales.length).toFixed(1));
  return {
    version: policy.version,
    filesScanned: allFiles.length,
    overallScore,
    overallGrade: scoreToGrade(overallScore, policy.scoring.gradeBands),
    totalP0,
    pass: totalP0 === 0,
    locales: perLocale,
  };
}

export function formatMarkdownReport(result) {
  const lines = [
    '# OIYO 다국어(i18n) 정량 품질 감사 리포트',
    '',
    `- 스캔 파일: **${result.filesScanned}개**`,
    `- 전체 평균 점수: **${result.overallScore} / 100 (${result.overallGrade})**`,
    `- P0 위반 건수: **${result.totalP0}건** (${result.pass ? 'PASS ✅' : 'FAIL ❌'})`,
    '',
    '| 로케일 | 키 수 | 누락/초과 | 보간 깨짐 | 한글 혼입 | 금지어 오역 | 오염 키 | 영문 잔존 | 길이비 | 점수 (등급) |',
    '|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|',
  ];
  for (const s of Object.values(result.locales)) {
    lines.push(
      `| \`${s.locale}\` | ${s.totalKeys} | ${s.missingKeys.length}/${s.extraKeys.length} | ${s.placeholderMismatches.length} | ${s.scriptLeaks.length} | ${s.blocklistHits.length} | ${s.pollutedKeys.length} | ${s.untranslatedEnglish.length} | ${s.avgLengthRatioVsPivot} | **${s.quantitativeScore} (${s.grade})** |`,
    );
  }

  const koReg = result.locales.ko?.registerStats;
  if (koReg) {
    const total = koReg.haeyo + koReg.hamnida + koReg.otherSentence;
    const haeyoPct = total ? Math.round((koReg.haeyo / total) * 100) : 0;
    const hamnidaPct = total ? Math.round((koReg.hamnida / total) * 100) : 0;
    lines.push(
      '',
      `### 한국어 어조 분포 (면제 파일 제외)`,
      `- 해요체: **${koReg.haeyo}건 (${haeyoPct}%)** · 합니다체: **${koReg.hamnida}건 (${hamnidaPct}%)** · 기타 문장형: ${koReg.otherSentence}건`,
    );
  }

  const details = [];
  for (const s of Object.values(result.locales)) {
    for (const m of s.placeholderMismatches) {
      details.push(`- [P0·보간] \`${s.locale}/${m.file}\` \`${m.key}\`: expected \`${JSON.stringify(m.expected)}\` got \`${JSON.stringify(m.actual)}\``);
    }
    for (const m of s.scriptLeaks) {
      details.push(`- [P0·혼입] \`${s.locale}/${m.file}\` \`${m.key}\`: ${m.value}`);
    }
    for (const m of s.blocklistHits) {
      details.push(`- [P0·오역] \`${s.locale}/${m.file}\` \`${m.key}\`: \`${m.term}\` → 권장 \`${m.suggested}\` (${m.reason})`);
    }
    for (const m of s.pollutedKeys.slice(0, 10)) {
      details.push(`- [P0·오염키] \`${s.locale}/${m.file}\` \`${m.key}\``);
    }
    for (const m of s.untranslatedEnglish.slice(0, 10)) {
      details.push(`- [P1·미번역] \`${s.locale}/${m.file}\` \`${m.key}\`: \`${m.value}\``);
    }
  }
  if (details.length) {
    lines.push('', '### 상세 검출 항목', ...details.slice(0, 50));
  }
  return lines.join('\n');
}

const TS_CORPUS_FILES = [
  'src/lib/fortune/periodic.ts',
  'src/data/dream-symbols.ts',
  'src/data/tarot-minor-arcana.ts',
  'src/data/test-explainers.ts',
  'src/lib/ontology/tension-copy.ts',
  'src/data/foundation-cards/elements.ts',
  'src/data/foundation-cards/daymaster.ts',
  'src/data/foundation-cards/zodiac.ts',
  'src/lib/ontology/symbolic-bridge.ts',
];

/**
 * 대용량 TS 해석 코퍼스 정적 감사 (AST 의존성 없이 라인 단위 안전 스캔).
 * 비-한국어 로케일 키(`en/ja/zh/es/fr`)의 문자열 리터럴에 한글이 유입되거나
 * 금지어가 섞인 경우를 조기 검출한다.
 */
export function auditTsCorpus({ repoRoot = REPO_ROOT, policy = loadPolicy() } = {}) {
  const reports = [];
  let totalIssues = 0;

  for (const rel of TS_CORPUS_FILES) {
    const abs = path.join(repoRoot, rel);
    if (!fs.existsSync(abs)) continue;
    const text = fs.readFileSync(abs, 'utf8');
    const lines = text.split('\n');
    const nonKoHangul = [];
    const blocklistHits = [];

    for (let i = 0; i < lines.length; i += 1) {
      const line = lines[i];
      const trimmed = line.trim();
      if (trimmed.startsWith('//') || trimmed.startsWith('*') || trimmed.startsWith('/*')) continue;

      // Single-line JSON/object style entries like: "ja": "..." or en: '...'
      const locMatches = line.matchAll(/(?:["'])(en|ja|zh|es|fr)(?:["'])\s*:\s*(["'])((?:\\.|(?!\2).)*)\2/g);
      for (const m of locMatches) {
        const loc = m[1];
        const val = m[3];
        if (HANGUL_RE.test(val)) {
          nonKoHangul.push({ line: i + 1, locale: loc, value: val.slice(0, 80) });
        }
        for (const rule of policy.blocklist[loc] || []) {
          if (rule.files.includes('*') && val.includes(rule.term)) {
            blocklistHits.push({ line: i + 1, locale: loc, term: rule.term, suggested: rule.suggested });
          }
        }
      }
    }

    const localeMentions = {};
    for (const l of policy.locales) {
      const re = new RegExp(`(?:["']?${l}["']?)\\s*:`, 'g');
      localeMentions[l] = (text.match(re) || []).length;
    }

    const extra = {};
    if (rel.endsWith('dream-symbols.ts')) {
      extra.traditionalCount = (text.match(/\btraditional\s*:/g) || []).length;
      extra.psychCount = (text.match(/\bpsych\s*:/g) || []).length;
    }

    const issueCount = nonKoHangul.length + blocklistHits.length;
    totalIssues += issueCount;
    reports.push({
      file: rel,
      bytes: Buffer.byteLength(text, 'utf8'),
      lines: lines.length,
      localeMentions,
      nonKoHangul,
      blocklistHits,
      issueCount,
      extra,
    });
  }

  return { totalIssues, pass: totalIssues === 0, files: reports };
}

export function formatTsCorpusMarkdown(tsResult) {
  const lines = [
    '',
    '## TS 해석 코퍼스 정적 감사 (`--include-ts`)',
    '',
    `- 스캔 파일: **${tsResult.files.length}개** · 검출 이슈: **${tsResult.totalIssues}건** (${tsResult.pass ? 'PASS ✅' : 'FAIL ❌'})`,
    '',
    '| 파일 | 크기(KB) | 라인 | 비한국어 한글혼입 | 금지어 | 비고 |',
    '|---|---:|---:|---:|---:|---|',
  ];
  for (const f of tsResult.files) {
    const note = f.extra?.traditionalCount !== undefined
      ? `traditional:${f.extra.traditionalCount} / psych:${f.extra.psychCount}`
      : `ko:${f.localeMentions.ko} en:${f.localeMentions.en} ja:${f.localeMentions.ja} zh:${f.localeMentions.zh}`;
    lines.push(
      `| \`${f.file}\` | ${(f.bytes / 1024).toFixed(1)} | ${f.lines} | ${f.nonKoHangul.length} | ${f.blocklistHits.length} | ${note} |`,
    );
  }
  for (const f of tsResult.files) {
    for (const h of f.nonKoHangul.slice(0, 10)) {
      lines.push(`- [P0·TS혼입] \`${f.file}:${h.line}\` (\`${h.locale}\`): ${h.value}`);
    }
    for (const b of f.blocklistHits.slice(0, 10)) {
      lines.push(`- [P0·TS금지어] \`${f.file}:${b.line}\` (\`${b.locale}\`): \`${b.term}\` → 권장 \`${b.suggested}\``);
    }
  }
  return lines.join('\n');
}

function parseArgs(argv) {
  const opts = { mode: 'check', file: null, includeTs: false, messagesDir: DEFAULT_MESSAGES, policyPath: DEFAULT_POLICY };
  for (let i = 0; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === '--json') opts.mode = 'json';
    else if (a === '--markdown') opts.mode = 'markdown';
    else if (a === '--check') opts.mode = 'check';
    else if (a === '--include-ts') opts.includeTs = true;
    else if (a === '--file') opts.file = argv[++i];
    else if (a === '--messages-dir') opts.messagesDir = path.resolve(argv[++i]);
    else if (a === '--policy') opts.policyPath = path.resolve(argv[++i]);
  }
  return opts;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const opts = parseArgs(process.argv.slice(2));
  const policy = loadPolicy(opts.policyPath);
  const result = auditMessagesDir({ messagesDir: opts.messagesDir, policy, onlyFile: opts.file });
  const tsResult = opts.includeTs ? auditTsCorpus({ repoRoot: REPO_ROOT, policy }) : null;
  if (opts.mode === 'json') {
    console.log(JSON.stringify(tsResult ? { ...result, tsCorpus: tsResult } : result, null, 2));
  } else if (opts.mode === 'markdown') {
    console.log(formatMarkdownReport(result) + (tsResult ? formatTsCorpusMarkdown(tsResult) : ''));
  } else {
    console.log(formatMarkdownReport(result) + (tsResult ? formatTsCorpusMarkdown(tsResult) : ''));
    const ok = result.pass && (!tsResult || tsResult.pass);
    if (!ok) {
      console.error(`\n[FAIL] i18n P0 위반 JSON=${result.totalP0}건 TS=${tsResult?.totalIssues ?? 0}건 검출.`);
      process.exit(1);
    }
    console.log(`\n[PASS] i18n P0 위반 0건 · 평균 ${result.overallScore}/100 (${result.overallGrade})`);
  }
}
