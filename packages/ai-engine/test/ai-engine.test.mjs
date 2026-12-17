import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import { PlainLanguageService } from '../src/plain-language/index.ts';

const sourceUrl = new URL('../src/', import.meta.url);
const passingSafetyEvaluator = {
  evaluate: async () => ({ status: 'passed', findings: [] }),
};

for (const moduleName of ['providers', 'retrieval', 'plain-language', 'translation', 'matching', 'evaluation']) {
  test(`${moduleName} boundary exists and is publicly exported`, () => {
    const modulePath = new URL(`../src/${moduleName}/index.ts`, import.meta.url);
    const entry = fs.readFileSync(new URL('../src/index.ts', import.meta.url), 'utf8');

    assert.ok(fs.existsSync(modulePath));
    assert.match(entry, new RegExp(`\\./${moduleName}/index\\.js`));
  });
}

test('AI engine package has no live network or secret declaration', () => {
  const manifest = JSON.parse(fs.readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
  const files = fs.readdirSync(sourceUrl);

  assert.ok(files.length >= 6);
  assert.doesNotMatch(JSON.stringify(manifest), /(?:API_KEY|SECRET|DATABASE_URL)/);

  for (const fileName of files.filter((name) => fs.statSync(new URL(`../src/${name}/`, import.meta.url)).isDirectory())) {
    const source = fs.readFileSync(new URL(`../src/${fileName}/index.ts`, import.meta.url), 'utf8');
    assert.doesNotMatch(source, /(?:fetch\s*\(|https?:\/\/|process\.env)/);
  }
});

test('plain-language service preserves the official source and discloses generated explanations', async () => {
  const source = {
    id: 'notice-086',
    title: 'Sample official notice',
    version: 'v3',
    text: 'Original wording.\nKeep every condition exactly as issued.',
    riskLevel: 'high-impact',
  };
  const audits = [];
  const records = [];
  let providerInput;
  const service = new PlainLanguageService({
    authorize: () => true,
    recordAudit: (event) => audits.push(event),
    saveRecord: (record) => records.push(record),
    safetyEvaluator: passingSafetyEvaluator,
    provider: {
      explain: async (request) => {
        providerInput = request;
        return {
          text: ' A clear explanation. ',
          sourceLength: source.text.length,
          citations: [{ start: 0, end: source.text.length, quote: source.text }],
        };
      },
    },
  });

  const result = await service.explain({ source, requesterId: 'reader-086' }, '2026-12-16T10:00:00.000Z');

  assert.equal(result.status, 'ready');
  assert.equal(result.source.text, source.text);
  assert.notEqual(result.source, source);
  assert.equal(Object.isFrozen(result.source), true);
  assert.equal(providerInput.text, source.text);
  assert.equal(result.explanation, 'A clear explanation.');
  assert.deepEqual(result.citations, [{ start: 0, end: source.text.length, quote: source.text }]);
  assert.equal(result.safetyEvaluation.status, 'passed');
  assert.equal(result.reviewStatus, 'human-review-required');
  assert.match(result.disclosure, /not the official wording|not official advice/);
  assert.equal(audits[0].action, 'plain-language.generated');
  assert.equal(records[0].sourceText, source.text);
  assert.deepEqual(records[0].citations, result.citations);
  assert.equal(records[0].safetyEvaluation.status, 'passed');
  assert.equal(records[0].reviewStatus, 'human-review-required');
});

test('plain-language service rejects unauthorized requests without revealing source text', async () => {
  let providerCalled = false;
  const audits = [];
  const source = { id: 'private-source', title: 'Private', version: '1', text: 'private wording', riskLevel: 'general' };
  const service = new PlainLanguageService({
    authorize: () => false,
    recordAudit: (event) => audits.push(event),
    saveRecord: () => assert.fail('Unauthorized source must not be persisted'),
    provider: { explain: async () => { providerCalled = true; return { text: 'No', sourceLength: source.text.length }; } },
  });

  const result = await service.explain({ source, requesterId: 'untrusted' }, '2026-12-16T10:00:00.000Z');

  assert.equal(result.status, 'unauthorized');
  assert.equal('source' in result, false);
  assert.equal(providerCalled, false);
  assert.equal(audits[0].action, 'plain-language.unauthorized');
});

test('plain-language service handles expired and unconfigured sources without generated claims', async () => {
  const audits = [];
  const savedRecords = [];
  let providerCalls = 0;
  const source = {
    id: 'expired-source',
    title: 'Notice',
    version: '1',
    text: 'Original notice.',
    expiresAt: '2026-12-15T00:00:00.000Z',
    riskLevel: 'general',
  };
  const service = new PlainLanguageService({
    authorize: () => true,
    recordAudit: (event) => audits.push(event),
    saveRecord: (record) => savedRecords.push(record),
    provider: { explain: async () => { providerCalls += 1; return { text: 'Generated', sourceLength: source.text.length }; } },
  });
  const expired = await service.explain({ source, requesterId: 'reader' }, '2026-12-16T10:00:00.000Z');
  const unavailable = await new PlainLanguageService({
    authorize: () => true,
    recordAudit: (event) => audits.push(event),
    saveRecord: (record) => savedRecords.push(record),
  }).explain({ source: { ...source, expiresAt: undefined }, requesterId: 'reader' }, '2026-12-16T10:00:00.000Z');

  assert.equal(expired.status, 'expired');
  assert.equal(unavailable.status, 'unconfigured');
  assert.equal(unavailable.source.text, source.text);
  assert.equal(providerCalls, 0);
  assert.deepEqual(savedRecords.map((record) => record.status), ['expired', 'unconfigured']);
  assert.deepEqual(audits.map((event) => event.action), ['plain-language.expired', 'plain-language.unconfigured']);
});

test('plain-language provider failures are audited and recoverable on a later request', async () => {
  const audits = [];
  let failed = false;
  const source = { id: 'source', title: 'Notice', version: '1', text: 'Exact source.', riskLevel: 'general' };
  const service = new PlainLanguageService({
    authorize: () => true,
    recordAudit: (event) => audits.push(event),
    saveRecord: () => undefined,
    safetyEvaluator: passingSafetyEvaluator,
    provider: {
      explain: async () => {
        if (!failed) {
          failed = true;
          throw new Error('Provider unavailable');
        }
        return {
          text: 'A clear explanation.',
          sourceLength: source.text.length,
          citations: [{ start: 0, end: source.text.length, quote: source.text }],
        };
      },
    },
  });
  const request = { source, requesterId: 'reader' };

  await assert.rejects(service.explain(request), /Provider unavailable/);
  const recovered = await service.explain(request);

  assert.equal(recovered.status, 'ready');
  assert.deepEqual(audits.map((event) => event.action), ['plain-language.failed', 'plain-language.generated']);
});

test('plain-language provider citations must exactly match the immutable source', async () => {
  const audits = [];
  const source = { id: 'citation-source', title: 'Source', version: 'v1', text: 'Authoritative wording.', riskLevel: 'general' };
  const service = new PlainLanguageService({
    authorize: () => true,
    recordAudit: (event) => audits.push(event),
    saveRecord: () => assert.fail('Invalid citations must not be persisted'),
    safetyEvaluator: passingSafetyEvaluator,
    provider: {
      explain: async () => ({
        text: 'Unsupported explanation.',
        sourceLength: source.text.length,
        citations: [{ start: 0, end: 5, quote: 'Other' }],
      }),
    },
  });

  await assert.rejects(service.explain({ source, requesterId: 'reader' }), /does not match the source/);
  assert.deepEqual(audits.map(({ action }) => action), ['plain-language.failed']);
});

test('plain-language explanations are withheld unless safety evaluation passes', async () => {
  const audits = [];
  const records = [];
  const source = { id: 'safety-source', title: 'Source', version: 'v1', text: 'Official text.', riskLevel: 'general' };
  const service = new PlainLanguageService({
    authorize: () => true,
    recordAudit: (event) => audits.push(event),
    saveRecord: (record) => records.push(record),
    provider: {
      explain: async () => ({
        text: 'A potentially unsafe explanation.',
        sourceLength: source.text.length,
        citations: [{ start: 0, end: source.text.length, quote: source.text }],
      }),
    },
    safetyEvaluator: {
      evaluate: async () => ({ status: 'blocked', findings: ['Unsupported high-impact instruction.'] }),
    },
  });

  const result = await service.explain({ source, requesterId: 'reader' });
  assert.equal(result.status, 'safety-blocked');
  assert.equal('explanation' in result, false);
  assert.deepEqual(result.findings, ['Unsupported high-impact instruction.']);
  assert.equal(records[0].status, 'safety_blocked');
  assert.equal(records[0].explanationText, undefined);
  assert.equal(records[0].safetyEvaluation.status, 'blocked');
  assert.deepEqual(audits.map(({ action }) => action), ['plain-language.safety-blocked']);

  const unavailable = await new PlainLanguageService({
    authorize: () => true,
    recordAudit: () => undefined,
    saveRecord: (record) => records.push(record),
    provider: {
      explain: async () => ({
        text: 'A clear explanation.',
        sourceLength: source.text.length,
        citations: [{ start: 0, end: source.text.length, quote: source.text }],
      }),
    },
  }).explain({ source, requesterId: 'reader' });
  assert.equal(unavailable.status, 'safety-blocked');
  assert.deepEqual(unavailable.findings, ['Safety evaluator is not configured.']);
  assert.equal(records.at(-1).explanationText, undefined);
  assert.equal(records.at(-1).safetyEvaluation.status, 'not-evaluated');
});

test('plain-language safety evaluation failures are audited and recoverable', async () => {
  const audits = [];
  let shouldFail = true;
  const source = { id: 'safety-retry', title: 'Source', version: 'v1', text: 'Exact issued wording.', riskLevel: 'general' };
  const service = new PlainLanguageService({
    authorize: () => true,
    recordAudit: (event) => audits.push(event),
    saveRecord: () => undefined,
    provider: {
      explain: async () => ({
        text: 'A clear explanation.',
        sourceLength: source.text.length,
        citations: [{ start: 0, end: source.text.length, quote: source.text }],
      }),
    },
    safetyEvaluator: {
      evaluate: async () => {
        if (shouldFail) {
          shouldFail = false;
          throw new Error('Safety evaluator unavailable');
        }
        return { status: 'passed', findings: [] };
      },
    },
  });
  const request = { source, requesterId: 'reader' };

  await assert.rejects(service.explain(request), /Safety evaluator unavailable/);
  const recovered = await service.explain(request);
  assert.equal(recovered.status, 'ready');
  assert.deepEqual(audits.map(({ action }) => action), ['plain-language.failed', 'plain-language.generated']);
});

test('plain-language translations retain original citations, language metadata and safety checks', async () => {
  const records = [];
  let translationRequest;
  const source = { id: 'translation-source', title: 'Source', version: 'v1', text: 'Official source wording.', riskLevel: 'general' };
  const service = new PlainLanguageService({
    authorize: () => true,
    recordAudit: () => undefined,
    saveRecord: (record) => records.push(record),
    translationProvider: {
      translate: async (request) => {
        translationRequest = request;
        return {
          text: 'Tafsiri ya mfano.',
          sourceLength: source.text.length,
          citations: [{ start: 0, end: source.text.length, quote: source.text }],
        };
      },
    },
    safetyEvaluator: {
      evaluate: async (input) => ({
        status: input.sourceLanguage === 'en' && input.targetLanguage === 'sw' ? 'passed' : 'blocked',
        findings: [],
      }),
    },
  });

  const result = await service.translate({
    source,
    requesterId: 'reader',
    sourceLanguage: 'en',
    targetLanguage: 'sw',
  });

  assert.equal(result.status, 'ready');
  assert.equal(result.kind, 'translation');
  assert.equal(result.sourceLanguage, 'en');
  assert.equal(result.targetLanguage, 'sw');
  assert.equal(translationRequest.text, source.text);
  assert.equal(translationRequest.targetLanguage, 'sw');
  assert.deepEqual(result.citations[0], { start: 0, end: source.text.length, quote: source.text });
  assert.equal(records[0].kind, 'translation');
  assert.equal(records[0].sourceLanguage, 'en');
  assert.equal(records[0].targetLanguage, 'sw');
  assert.equal(records[0].outputText, 'Tafsiri ya mfano.');
  assert.equal(records[0].explanationText, undefined);
  await assert.rejects(service.translate({
    source,
    requesterId: 'reader',
    sourceLanguage: '',
    targetLanguage: 'sw',
  }), /source and target languages/);
  const unavailable = await new PlainLanguageService({
    authorize: () => true,
    recordAudit: () => undefined,
    saveRecord: (record) => records.push(record),
  }).translate({
    source,
    requesterId: 'reader',
    sourceLanguage: 'en',
    targetLanguage: 'sw',
  });
  assert.equal(unavailable.status, 'unconfigured');
  assert.equal(unavailable.source.text, source.text);
  assert.equal(records.at(-1).kind, 'translation');
});
