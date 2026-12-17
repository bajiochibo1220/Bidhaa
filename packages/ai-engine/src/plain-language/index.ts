import type { LanguageCode, TranslationRequest } from '../translation/index.js';

export type PlainLanguageRiskLevel = 'general' | 'high-impact';

export interface PlainLanguageSource {
  readonly id: string;
  readonly title: string;
  readonly version: string;
  readonly text: string;
  readonly url?: string;
  readonly publishedAt?: string;
  readonly expiresAt?: string;
  readonly riskLevel: PlainLanguageRiskLevel;
}

export interface PlainLanguageRequest {
  readonly source: PlainLanguageSource;
  readonly requesterId: string;
  readonly readingLevel?: 'plain' | 'simple';
}

export interface PlainLanguageTranslationRequest extends PlainLanguageRequest {
  readonly sourceLanguage: LanguageCode;
  readonly targetLanguage: LanguageCode;
}

export interface PlainLanguageResult {
  readonly text: string;
  readonly sourceLength: number;
  readonly citations: readonly PlainLanguageCitation[];
}

export interface PlainLanguageCitation {
  readonly start: number;
  readonly end: number;
  readonly quote: string;
}

export type PlainLanguageSafetyStatus = 'passed' | 'blocked' | 'not-evaluated';

export interface PlainLanguageSafetyEvaluation {
  readonly status: PlainLanguageSafetyStatus;
  readonly findings: readonly string[];
}

export interface PlainLanguageSafetyEvaluator {
  evaluate(input: {
    readonly source: PlainLanguageSource;
    readonly explanation: string;
    readonly citations: readonly PlainLanguageCitation[];
    readonly sourceLanguage?: string;
    readonly targetLanguage?: string;
  }): Promise<PlainLanguageSafetyEvaluation>;
}

export interface PlainLanguageProviderRequest {
  readonly text: string;
  readonly readingLevel: 'plain' | 'simple';
}

export interface PlainLanguageProvider {
  explain(request: PlainLanguageProviderRequest): Promise<PlainLanguageResult>;
}

export interface PlainLanguageTranslationProvider {
  translate(request: TranslationRequest): Promise<PlainLanguageResult>;
}

type PlainLanguageOperation =
  | { readonly kind: 'explanation' }
  | { readonly kind: 'translation'; readonly sourceLanguage: string; readonly targetLanguage: string };

export type PlainLanguageAuditAction =
  | 'plain-language.unauthorized'
  | 'plain-language.expired'
  | 'plain-language.unconfigured'
  | 'plain-language.generated'
  | 'plain-language.safety-blocked'
  | 'plain-language.failed';

export interface PlainLanguageAuditEvent {
  readonly action: PlainLanguageAuditAction;
  readonly sourceId: string;
  readonly sourceVersion: string;
  readonly requesterId: string;
  readonly occurredAt: string;
}

export interface PlainLanguageRecord {
  readonly sourceId: string;
  readonly sourceTitle: string;
  readonly sourceVersion: string;
  readonly sourceText: string;
  readonly kind: 'explanation' | 'translation';
  readonly sourceLanguage?: string;
  readonly targetLanguage?: string;
  readonly sourceUrl?: string;
  readonly requesterId: string;
  readonly outputText?: string;
  readonly explanationText?: string;
  readonly readingLevel: 'plain' | 'simple';
  readonly riskLevel: PlainLanguageRiskLevel;
  readonly status: 'generated' | 'unconfigured' | 'expired' | 'safety_blocked';
  readonly reviewStatus: 'not-required' | 'human-review-required';
  readonly citations: readonly PlainLanguageCitation[];
  readonly safetyEvaluation: PlainLanguageSafetyEvaluation;
  readonly expiresAt?: string;
  readonly createdAt: string;
}

export interface PlainLanguageServiceOptions {
  readonly authorize: (request: PlainLanguageRequest) => boolean | Promise<boolean>;
  readonly recordAudit: (event: PlainLanguageAuditEvent) => void | Promise<void>;
  readonly saveRecord: (record: PlainLanguageRecord) => void | Promise<void>;
  readonly provider?: PlainLanguageProvider;
  readonly translationProvider?: PlainLanguageTranslationProvider;
  readonly safetyEvaluator?: PlainLanguageSafetyEvaluator;
}

export type PlainLanguageOutcome =
  | { readonly status: 'unauthorized'; readonly disclosure: string }
  | { readonly status: 'expired'; readonly source: PlainLanguageSource; readonly disclosure: string }
  | { readonly status: 'unconfigured'; readonly source: PlainLanguageSource; readonly disclosure: string }
  | {
      readonly status: 'safety-blocked';
      readonly source: PlainLanguageSource;
      readonly findings: readonly string[];
      readonly disclosure: string;
    }
  | {
      readonly status: 'ready';
      readonly source: PlainLanguageSource;
      readonly kind: 'explanation' | 'translation';
      readonly sourceLanguage?: string;
      readonly targetLanguage?: string;
      readonly explanation: string;
      readonly citations: readonly PlainLanguageCitation[];
      readonly safetyEvaluation: PlainLanguageSafetyEvaluation;
      readonly sourceLength: number;
      readonly reviewStatus: 'not-required' | 'human-review-required';
      readonly disclosure: string;
    };

export function normalizePlainLanguageText(text: string): string {
  const normalized = text.replace(/\s+/g, ' ').trim();
  if (normalized.length === 0) {
    throw new Error('Plain-language source text must not be empty');
  }
  return normalized;
}

export function validatePlainLanguageRequest(request: PlainLanguageRequest): PlainLanguageRequest {
  const { source } = request;
  if (!request.requesterId.trim() || !source.id.trim() || !source.title.trim() || !source.version.trim()) {
    throw new TypeError('Requester and source identity, title and version are required');
  }
  normalizePlainLanguageText(source.text);
  if (!['general', 'high-impact'].includes(source.riskLevel)) {
    throw new TypeError('Plain-language source risk level is invalid');
  }
  if (request.readingLevel !== undefined && !['plain', 'simple'].includes(request.readingLevel)) {
    throw new TypeError('Plain-language reading level is invalid');
  }
  if (source.expiresAt !== undefined && !Number.isFinite(new Date(source.expiresAt).getTime())) {
    throw new TypeError('Plain-language source expiry is invalid');
  }
  if (source.publishedAt !== undefined && !Number.isFinite(new Date(source.publishedAt).getTime())) {
    throw new TypeError('Plain-language source publication time is invalid');
  }
  if (source.url !== undefined && !/^https:\/\//i.test(source.url)) {
    throw new TypeError('Plain-language source URL must use HTTPS');
  }
  return request;
}

export class PlainLanguageService {
  private readonly options: PlainLanguageServiceOptions;

  constructor(options: PlainLanguageServiceOptions) {
    this.options = options;
  }

  async explain(request: PlainLanguageRequest, now = new Date().toISOString()): Promise<PlainLanguageOutcome> {
    return this.transform(request, now, { kind: 'explanation' });
  }

  async translate(request: PlainLanguageTranslationRequest, now = new Date().toISOString()): Promise<PlainLanguageOutcome> {
    if (!request.sourceLanguage.trim() || !request.targetLanguage.trim()) {
      throw new TypeError('Plain-language source and target languages are required');
    }
    return this.transform(request, now, {
      kind: 'translation',
      sourceLanguage: request.sourceLanguage,
      targetLanguage: request.targetLanguage,
    });
  }

  private async transform(
    request: PlainLanguageRequest,
    now: string,
    operation: PlainLanguageOperation,
  ): Promise<PlainLanguageOutcome> {
    const requestSnapshot = Object.freeze({
      ...request,
      source: Object.freeze({ ...request.source }),
    });
    validatePlainLanguageRequest(requestSnapshot);
    const checkedAt = new Date(now);
    if (!Number.isFinite(checkedAt.getTime())) throw new TypeError('Plain-language check time is invalid');
    const auditBase = {
      sourceId: requestSnapshot.source.id,
      sourceVersion: requestSnapshot.source.version,
      requesterId: requestSnapshot.requesterId,
      occurredAt: checkedAt.toISOString(),
    };
    const readingLevel = requestSnapshot.readingLevel ?? 'plain';

    if (!await this.options.authorize(requestSnapshot)) {
      await this.options.recordAudit({ ...auditBase, action: 'plain-language.unauthorized' });
      return Object.freeze({
        status: 'unauthorized',
        disclosure: 'You are not authorized to request an explanation of this source.',
      });
    }

    if (requestSnapshot.source.expiresAt && checkedAt.getTime() >= new Date(requestSnapshot.source.expiresAt).getTime()) {
      await this.options.saveRecord(this.createRecord(requestSnapshot, readingLevel, checkedAt.toISOString(), 'expired',
        undefined, 'not-required', [], undefined, operation));
      await this.options.recordAudit({ ...auditBase, action: 'plain-language.expired' });
      return Object.freeze({
        status: 'expired',
        source: requestSnapshot.source,
        disclosure: `This source has expired. Read the issuing organization’s current version before requesting AI ${operation.kind} output.`,
      });
    }

    const providerConfigured = operation.kind === 'explanation'
      ? Boolean(this.options.provider)
      : Boolean(this.options.translationProvider);
    if (!providerConfigured) {
      await this.options.saveRecord(this.createRecord(requestSnapshot, readingLevel, checkedAt.toISOString(), 'unconfigured',
        undefined, 'not-required', [], undefined, operation));
      await this.options.recordAudit({ ...auditBase, action: 'plain-language.unconfigured' });
      return Object.freeze({
        status: 'unconfigured',
        source: requestSnapshot.source,
        disclosure: `AI ${operation.kind}s are unavailable. The original source is shown unchanged.`,
      });
    }

    try {
      let generated: PlainLanguageResult;
      if (operation.kind === 'explanation') {
        const provider = this.options.provider;
        if (!provider) throw new TypeError('Plain-language explanation provider is not configured');
        generated = await provider.explain({ text: requestSnapshot.source.text, readingLevel });
      } else {
        const provider = this.options.translationProvider;
        if (!provider) throw new TypeError('Plain-language translation provider is not configured');
        generated = await provider.translate({
          text: requestSnapshot.source.text,
          sourceLanguage: operation.sourceLanguage,
          targetLanguage: operation.targetLanguage,
        });
      }
      if (!Number.isInteger(generated.sourceLength) || generated.sourceLength !== requestSnapshot.source.text.length) {
        throw new TypeError('Plain-language provider returned an invalid source length');
      }
      const explanation = normalizePlainLanguageText(generated.text);
      const citations = this.validateCitations(generated.citations, requestSnapshot.source);
      const safetyEvaluation = await this.evaluateSafety(requestSnapshot.source, explanation, citations, operation);
      if (safetyEvaluation.status !== 'passed') {
        await this.options.saveRecord(this.createRecord(
          requestSnapshot,
          readingLevel,
          checkedAt.toISOString(),
          'safety_blocked',
          undefined,
          'not-required',
          citations,
          safetyEvaluation,
          operation,
        ));
        await this.options.recordAudit({ ...auditBase, action: 'plain-language.safety-blocked' });
        return Object.freeze({
          status: 'safety-blocked',
          source: requestSnapshot.source,
          findings: safetyEvaluation.findings,
          disclosure: `The generated ${operation.kind} was withheld because it did not pass the configured safety evaluation. The original source remains authoritative.`,
        });
      }
      const reviewStatus = requestSnapshot.source.riskLevel === 'high-impact' ? 'human-review-required' : 'not-required';
      await this.options.saveRecord(this.createRecord(
        requestSnapshot,
        readingLevel,
        checkedAt.toISOString(),
        'generated',
        explanation,
        reviewStatus,
        citations,
        safetyEvaluation,
        operation,
      ));
      await this.options.recordAudit({ ...auditBase, action: 'plain-language.generated' });
      return Object.freeze({
        status: 'ready',
        source: requestSnapshot.source,
        kind: operation.kind,
        ...(operation.kind === 'translation' ? {
          sourceLanguage: operation.sourceLanguage,
          targetLanguage: operation.targetLanguage,
        } : {}),
        explanation,
        citations,
        safetyEvaluation,
        sourceLength: requestSnapshot.source.text.length,
        reviewStatus,
        disclosure: requestSnapshot.source.riskLevel === 'high-impact'
          ? `AI-assisted ${operation.kind}. It is not official advice and requires qualified human review. The original source remains authoritative.`
          : `AI-assisted ${operation.kind}. It is not the official wording. The original source remains authoritative.`,
      });
    } catch (error) {
      try {
        await this.options.recordAudit({ ...auditBase, action: 'plain-language.failed' });
      } catch (auditError) {
        throw new AggregateError([error, auditError], 'Plain-language generation and audit recording both failed');
      }
      throw error;
    }
  }

  private createRecord(
    request: PlainLanguageRequest,
    readingLevel: 'plain' | 'simple',
    createdAt: string,
    status: PlainLanguageRecord['status'],
    explanationText?: string,
    reviewStatus: PlainLanguageRecord['reviewStatus'] = 'not-required',
    citations: readonly PlainLanguageCitation[] = [],
    safetyEvaluation: PlainLanguageSafetyEvaluation = Object.freeze({ status: 'not-evaluated', findings: Object.freeze([]) }),
    operation: PlainLanguageOperation = { kind: 'explanation' },
  ): PlainLanguageRecord {
    return Object.freeze({
      sourceId: request.source.id,
      sourceTitle: request.source.title,
      sourceVersion: request.source.version,
      sourceText: request.source.text,
      kind: operation.kind,
      ...(operation.kind === 'translation' ? {
        sourceLanguage: operation.sourceLanguage,
        targetLanguage: operation.targetLanguage,
      } : {}),
      ...(request.source.url ? { sourceUrl: request.source.url } : {}),
      requesterId: request.requesterId,
      ...(explanationText ? { outputText: explanationText } : {}),
      ...(explanationText && operation.kind === 'explanation' ? { explanationText } : {}),
      readingLevel,
      riskLevel: request.source.riskLevel,
      status,
      reviewStatus,
      citations: Object.freeze(citations.map((citation) => Object.freeze({ ...citation }))),
      safetyEvaluation: Object.freeze({
        status: safetyEvaluation.status,
        findings: Object.freeze([...safetyEvaluation.findings]),
      }),
      ...(request.source.expiresAt ? { expiresAt: request.source.expiresAt } : {}),
      createdAt,
    });
  }

  private validateCitations(
    citations: readonly PlainLanguageCitation[],
    source: PlainLanguageSource,
  ): readonly PlainLanguageCitation[] {
    if (!Array.isArray(citations) || citations.length === 0) {
      throw new TypeError('Plain-language provider must return source citations');
    }
    return Object.freeze(citations.map((citation) => {
      if (!Number.isInteger(citation.start) || !Number.isInteger(citation.end) ||
        citation.start < 0 || citation.end <= citation.start || citation.end > source.text.length ||
        typeof citation.quote !== 'string' || source.text.slice(citation.start, citation.end) !== citation.quote) {
        throw new TypeError('Plain-language provider returned a citation that does not match the source');
      }
      return Object.freeze({ start: citation.start, end: citation.end, quote: citation.quote });
    }));
  }

  private async evaluateSafety(
    source: PlainLanguageSource,
    explanation: string,
    citations: readonly PlainLanguageCitation[],
    operation: PlainLanguageOperation,
  ): Promise<PlainLanguageSafetyEvaluation> {
    if (!this.options.safetyEvaluator) {
      return Object.freeze({ status: 'not-evaluated', findings: Object.freeze(['Safety evaluator is not configured.']) });
    }
    const result = await this.options.safetyEvaluator.evaluate({
      source,
      explanation,
      citations,
      ...(operation.kind === 'translation' ? {
        sourceLanguage: operation.sourceLanguage,
        targetLanguage: operation.targetLanguage,
      } : {}),
    });
    if (!result || !['passed', 'blocked', 'not-evaluated'].includes(result.status) ||
      !Array.isArray(result.findings) || result.findings.some((finding) => typeof finding !== 'string')) {
      throw new TypeError('Plain-language safety evaluator returned an invalid result');
    }
    return Object.freeze({ status: result.status, findings: Object.freeze([...result.findings]) });
  }
}
