export type MatchingDirection =
  | 'requirement-to-supplier' | 'supplier-to-requirement'
  | 'job-to-candidate' | 'candidate-to-job'
  | 'scholarship-to-student' | 'student-to-scholarship'
  | 'attachment-to-student' | 'student-to-attachment'
  | 'produce-to-buyer' | 'buyer-to-produce';

export type MatchType = 'exact' | 'partial' | 'semantic' | 'category' | 'capability' | 'skill' | 'credential' | 'location' | 'price' | 'availability';

export interface MatchingCandidate {
  readonly candidateId: string;
  readonly direction: MatchingDirection;
  readonly ownerUserId: string;
  readonly entityId: string;
  readonly attributes: Readonly<Record<string, string | number | boolean>>;
  readonly available: boolean;
}

export interface ExtractedRequirement {
  readonly keywords: readonly string[];
  readonly entities: readonly string[];
  readonly attributes: readonly string[];
  readonly intent: string;
  readonly location?: string | undefined;
  readonly timing?: string | undefined;
  readonly quantity?: number | undefined;
  readonly budget?: number | undefined;
  readonly categoryHints: readonly string[];
  readonly synonyms: readonly string[];
}

export type MatchingTargetType = 'business' | 'product' | 'service' | 'job' | 'course' | 'person' | 'opportunity';

export interface MatchingRankWeights {
  readonly relevance: number;
  readonly distance: number;
  readonly rating: number;
  readonly price: number;
  readonly availability: number;
  readonly responseTime: number;
  readonly reliability: number;
  readonly verification: number;
  readonly trust: number;
  readonly userPreference: number;
}

export interface MatchingNotificationPreference {
  readonly userId: string;
  readonly consent: boolean;
  readonly frequency: 'immediate' | 'daily' | 'weekly';
  readonly channels: readonly ('in-app' | 'email' | 'sms' | 'whatsapp' | 'push')[];
}

export const MATCH_API_ROUTE_CONTRACTS = Object.freeze([
  { method: 'POST', path: '/api/match/extract', runtime: 'present-in-memory' },
  { method: 'POST', path: '/api/match/find', runtime: 'present-in-memory' },
  { method: 'POST', path: '/api/match/rank', runtime: 'present-in-memory' },
  { method: 'POST', path: '/api/match/notify', runtime: 'present-in-memory' },
]);

export const MATCH_EVENTS = Object.freeze(['match.extracted', 'match.found', 'match.notified'] as const);

export function getMatchingKpiTargets() {
  return Object.freeze({
    extractMs: '<=200ms target',
    matchMsFor10k: '<=500ms target',
    rankMs: '<=100ms target',
    notifyMsPerUser: '<=1000ms target',
  });
}

export function useMatchContract(text: string, targetType: MatchingTargetType) {
  return Object.freeze({ hookName: 'useMatch', text, targetType, status: 'present-in-memory' });
}

export function createLenovoLaptopDemoMatches() {
  const fixtures = ['TechHub Ltd', 'CompuWorld', 'Digital Store', 'ByteWorks', 'Laptop Point', 'MicroTech', 'Campus Gadgets', 'City Computers', 'Kenya Tech', 'Westlands IT', 'Nairobi Devices', 'Compute Kenya', 'Smart Gear', 'Office Systems'];
  return Object.freeze(fixtures.map((name, index) => Object.freeze({
    businessName: name,
    location: ['Westlands', 'CBD', 'Karen', 'Thika', 'Kilimani', 'Ngara', 'Kasarani', 'Parklands', 'Lavington', 'Westlands', 'CBD', 'Karen', 'Ngara', 'Industrial Area'][index],
    rating: [4.8, 4.6, 4.7, 4.5, 4.4, 4.6, 4.3, 4.5, 4.2, 4.7, 4.4, 4.6, 4.3, 4.5][index],
    priceKes: [45000, 42000, 48000, 43000, 46000, 44000, 41000, 47000, 40000, 49000, 43500, 44500, 42500, 45500][index],
    source: 'local-prompt-fixture',
  })));
}

export function getMatchingDemoKpis() {
  return Object.freeze({
    extractAccuracy: '>=90% target',
    matchRelevance: '>=85% target',
    notificationOpen: '>=40% target',
    responseP95: '<=500ms target',
    measurements: 'live telemetry unresolved',
  });
}

export function useMatchNotificationsContract(userId: string) {
  return Object.freeze({ hookName: 'useMatchNotifications', userId, status: 'present-in-memory' });
}

export interface MatchingResult {
  readonly candidate: MatchingCandidate;
  readonly score: number;
  readonly reasons: readonly string[];
}

export class SharedMatchingEngine {
  extract(text: string): ExtractedRequirement {
    if (!text.trim()) throw new TypeError('Matching extraction text is required');
    const normalized = text.trim();
    const lower = normalized.toLowerCase();
    const keywords = [...new Set(normalized.match(/[A-Za-z]+(?:-[A-Za-z]+)*|\d+(?:GB|MB)?/gi)?.map((word) => word) ?? [])];
    const entities = /lenovo|laptop|hospital|cardio|lawyer|course|job|scholarship/i.test(normalized)
      ? [...new Set(normalized.match(/Lenovo|laptop|hospital|cardio(?:logist)?|lawyer|course|job|scholarship/gi)?.map((word) => word) ?? [])]
      : Object.freeze([]);
    const ram = normalized.match(/(\d+)GB\s+RAM/i);
    const attributes = ram ? Object.freeze([`RAM:${ram[1]}GB`]) : Object.freeze([]);
    const categoryHints: string[] = [];
    if (/laptop|lenovo|ram|product|technology|electronics/i.test(normalized)) categoryHints.push('Technology & Electronics');
    if (/cardio|hospital|health|chest pain/i.test(normalized)) categoryHints.push('Health');
    if (/course|scholarship|education|student/i.test(normalized)) categoryHints.push('Education');
    const synonyms = /laptop/i.test(normalized) ? Object.freeze(['notebook', 'portable computer']) : Object.freeze([]);
    const quantity = normalized.match(/\b(\d+)\s*(?:business|candidate|result|item)/i)?.[1];
    return Object.freeze({
      keywords: Object.freeze(keywords),
      entities: Object.freeze(entities),
      attributes,
      intent: /find|match|need/i.test(normalized) ? 'find' : 'describe',
      location: undefined,
      timing: undefined,
      quantity: quantity ? Number(quantity) : undefined,
      budget: undefined,
      categoryHints: Object.freeze(categoryHints),
      synonyms,
    });
  }

  private readonly candidates = new Map<string, MatchingCandidate>();

  registerCandidate(candidate: MatchingCandidate): MatchingCandidate {
    if (!candidate.candidateId.trim() || !candidate.ownerUserId.trim() || !candidate.entityId.trim()) throw new TypeError('Matching candidate id, owner and entity are required');
    const saved = Object.freeze({ ...candidate, attributes: Object.freeze({ ...candidate.attributes }) });
    this.candidates.set(saved.candidateId, saved);
    return saved;
  }

  rank(results: readonly MatchingResult[], weights: MatchingRankWeights = Object.freeze({ relevance: 10, distance: 5, rating: 5, price: 5, availability: 5, responseTime: 3, reliability: 3, verification: 4, trust: 4, userPreference: 6 })):
    readonly (MatchingResult & { readonly transparentRanking: readonly string[] })[] {
    if (results.some((result) => !result.candidate || !Array.isArray(result.reasons))) {
      throw new TypeError('Matching rank input requires candidates and reasons');
    }
    return Object.freeze([...results].sort((left, right) => right.score - left.score).map((result) => Object.freeze({
      ...result,
      transparentRanking: Object.freeze([
        `Relevance score ${result.score}`,
        ...result.reasons,
        `Verification ${result.candidate.attributes?.verified === true ? 'confirmed' : 'not confirmed'}`,
      ]),
      rankingWeights: Object.freeze({ ...weights }),
    })));
  }

  notify(userId: string, preference: MatchingNotificationPreference, matches: readonly MatchingResult[]): readonly string[] {
    if (!userId.trim()) throw new TypeError('Matching notification user is required');
    if (preference.userId !== userId) throw new TypeError('Matching notification owner mismatch');
    if (!preference.consent) return Object.freeze([]);
    if (!preference.channels.length) throw new TypeError('Matching notification requires at least one channel');
    return Object.freeze(matches.map((result) => `${result.candidate.entityId}:${preference.frequency}:${preference.channels.join(',')}`));
  }

  match(direction: MatchingDirection, ownerUserId: string, requirements: Readonly<Record<string, string | number | boolean>>): readonly MatchingResult[] {
    if (!ownerUserId.trim()) throw new TypeError('Matching owner is required');
    const results = [...this.candidates.values()].filter((candidate) =>
      candidate.direction === direction &&
      candidate.available &&
      (requirements.category === undefined || candidate.attributes.category === requirements.category)
    ).map((candidate) => {
      const reasons: string[] = [];
      let score = 50;
      for (const [key, expected] of Object.entries(requirements)) {
        if (candidate.attributes[key] === expected) { score += 20; reasons.push(`Exact match: ${key}`); }
        else if (candidate.attributes[key] !== undefined) reasons.push(`Partial match: ${key}`);
      }
      if (candidate.attributes.verified === true) { score += 10; reasons.push('Verified'); }
      return Object.freeze({ candidate, score: Math.min(score, 100), reasons: Object.freeze(reasons) });
    }).sort((left, right) => right.score - left.score);
    return Object.freeze(results);
  }
}
