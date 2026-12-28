import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { auditMessagesDir, loadPolicy } from './audit-i18n-quality.mjs';
import { buildRubricTemplate, compareVariants, computeRubricScore } from './compare-i18n-ab.mjs';

function makeFixture(filesByLocale) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'oiyo-i18n-test-'));
  for (const [locale, files] of Object.entries(filesByLocale)) {
    const ldir = path.join(dir, locale);
    fs.mkdirSync(ldir, { recursive: true });
    for (const [name, content] of Object.entries(files)) {
      fs.writeFileSync(path.join(ldir, name), JSON.stringify(content, null, 2), 'utf8');
    }
  }
  return dir;
}

const ALL_LOCALES = ['ko', 'en', 'ja', 'zh', 'es', 'fr'];

function cleanSet() {
  const base = {
    en: { 'sample.json': { score: 'Score: {score}/100', wood: 'Wood', note: 'Grow with balance.' } },
    ko: { 'sample.json': { score: '점수: {score}/100', wood: '목(木)', note: '균형 있게 자라가요.' } },
    ja: { 'sample.json': { score: 'スコア: {score}/100', wood: '木', note: 'バランスよく育ちます。' } },
    zh: { 'sample.json': { score: '分数: {score}/100', wood: '木', note: '在平衡中成长。' } },
    es: { 'sample.json': { score: 'Puntuación: {score}/100', wood: 'Madera', note: 'Crece con equilibrio.' } },
    fr: { 'sample.json': { score: 'Score : {score}/100', wood: 'Bois', note: 'Grandissez avec équilibre.' } },
  };
  return base;
}

test('clean fixture passes with 100 score and 0 P0 issues', () => {
  const dir = makeFixture(cleanSet());
  try {
    const res = auditMessagesDir({ messagesDir: dir, policy: loadPolicy() });
    assert.equal(res.pass, true);
    assert.equal(res.totalP0, 0);
    assert.equal(res.overallScore, 100);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('detects placeholder translation, Hangul leakage, blocklist, and polluted keys', () => {
  const bad = cleanSet();
  bad.ko['sample.json'].score = '점수: {점수}/100';
  bad.ja['sample.json'].note = '存在の驚이로움을目にします。';
  bad.ko['saju.json'] = { elements: { wood: { name: '목재' } }, '': '' };
  for (const l of ALL_LOCALES) {
    if (l !== 'ko') bad[l]['saju.json'] = { elements: { wood: { name: 'Wood' } } };
  }
  const dir = makeFixture(bad);
  try {
    const res = auditMessagesDir({ messagesDir: dir, policy: loadPolicy() });
    assert.equal(res.pass, false);
    assert.equal(res.locales.ko.placeholderMismatches.length, 1);
    assert.equal(res.locales.ja.scriptLeaks.length, 1);
    assert.equal(res.locales.ko.blocklistHits.length, 1);
    assert.equal(res.locales.ko.pollutedKeys.length, 1);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('compareVariants selects B on improvement and blocks B on P0 regression', () => {
  const policy = loadPolicy();
  const dirA = makeFixture(cleanSet());
  const dirB = makeFixture(cleanSet());
  try {
    const rubric = {
      A: {
        accuracy: 75,
        naturalness: 50,
        tone_register: 50,
        cultural_transcreation: 50,
        interpretive_depth: 50,
        epistemic_safety: 75,
        must_visit_value: 50,
      },
      B: {
        accuracy: 100,
        naturalness: 100,
        tone_register: 100,
        cultural_transcreation: 100,
        interpretive_depth: 100,
        epistemic_safety: 100,
        must_visit_value: 100,
      },
    };
    const r1 = compareVariants({ dirA, dirB, rubric, policy });
    assert.equal(r1.decision, 'B');
    assert.equal(computeRubricScore(rubric.B, policy).total, 100);

    // Ensure rubric weights sum strictly to 100 and include must_visit_value for all 4 channels.
    const weightSum = policy.rubric.dimensions.reduce((acc, d) => acc + d.weight, 0);
    assert.equal(weightSum, 100);
    for (const ch of ['site', 'social', 'game', 'tool']) {
      const tpl = buildRubricTemplate(policy, ch);
      assert.equal(tpl.meta.channel, ch);
      assert.ok(tpl.mustVisitChecklist.length >= 3);
      assert.ok('must_visit_value' in tpl.A);
    }

    // Introduce P0 regression into B
    const brokenPath = path.join(dirB, 'ja', 'sample.json');
    const broken = JSON.parse(fs.readFileSync(brokenPath, 'utf8'));
    broken.note = '한글혼입';
    fs.writeFileSync(brokenPath, JSON.stringify(broken, null, 2), 'utf8');

    const r2 = compareVariants({ dirA, dirB, rubric, policy });
    assert.equal(r2.decision, 'BLOCKED');
  } finally {
    fs.rmSync(dirA, { recursive: true, force: true });
    fs.rmSync(dirB, { recursive: true, force: true });
  }
});
