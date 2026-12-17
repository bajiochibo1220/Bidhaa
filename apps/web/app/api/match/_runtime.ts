import {
  SharedMatchingEngine,
  type ExtractedRequirement,
  type MatchingCandidate,
  type MatchingResult,
  type MatchingTargetType,
  type MatchingNotificationPreference,
  createLenovoLaptopDemoMatches,
} from '../../../../../packages/shared-kernel/src/matching/index';

type RuntimeGlobal = typeof globalThis & {
  bidhaaLinkMatchingEngine?: SharedMatchingEngine;
};

export const matchingEngine = (() => {
  const runtime = globalThis as RuntimeGlobal;
  runtime.bidhaaLinkMatchingEngine ??= new SharedMatchingEngine();
  return runtime.bidhaaLinkMatchingEngine;
})();

export function authenticateMatchRequest(request: Request): { readonly userId: string; readonly role: 'public' | 'admin' | 'provider' } | null {
  const userId = request.headers.get('x-bidhaalink-user-id')?.trim();
  const role = request.headers.get('x-bidhaalink-role')?.trim();
  if (!userId || (role !== 'public' && role !== 'admin' && role !== 'provider')) return null;
  return Object.freeze({ userId, role });
}

export function matchJson(value: unknown, status = 200): Response {
  return Response.json(value, { status });
}

export function registerLocalMatchCandidates(ownerUserId: string): void {
  const fixtures: readonly MatchingCandidate[] = [
    { candidateId: 'aga-khan', direction: 'requirement-to-supplier', ownerUserId, entityId: 'Aga Khan Hospital', attributes: { category: 'Health', specialty: 'Cardiology', location: 'Nairobi', verified: true }, available: true },
    { candidateId: 'aga-khan-er', direction: 'requirement-to-supplier', ownerUserId, entityId: 'Aga Khan Emergency Department', attributes: { category: 'Health', specialty: 'Emergency', location: 'Nairobi', verified: true }, available: true },
    { candidateId: 'dr-smith', direction: 'requirement-to-supplier', ownerUserId, entityId: 'Dr. Jane Smith — Cardiologist', attributes: { category: 'Health', specialty: 'Cardiology', location: 'Nairobi', verified: true }, available: true },
    { candidateId: 'legal-practice', direction: 'requirement-to-supplier', ownerUserId, entityId: 'Jane Smith Legal Practice', attributes: { category: 'Professional Services', specialty: 'Law', location: 'Nairobi', verified: true }, available: true },
  ];
  for (const fixture of fixtures) matchingEngine.registerCandidate(fixture);
  for (const [index, fixture] of createLenovoLaptopDemoMatches().entries()) {
    matchingEngine.registerCandidate({
      candidateId: `lenovo-${index + 1}`,
      direction: 'requirement-to-supplier',
      ownerUserId,
      entityId: fixture.businessName,
      attributes: {
        category: 'Technology & Electronics',
        brand: 'Lenovo',
        ram: '4GB',
        location: fixture.location ?? 'Nairobi',
        price: fixture.priceKes ?? 0,
        verified: true,
      },
      available: true,
    });
  }
}

export function findLocalMatches(ownerUserId: string, text: string, targetType: MatchingTargetType): readonly MatchingResult[] {
  if (!text.trim()) throw new TypeError('Matching text is required');
  registerLocalMatchCandidates(ownerUserId);
  const extracted = matchingEngine.extract(text);
  const requirements: Record<string, string | number | boolean> = {};
  for (const categoryHint of extracted.categoryHints) requirements.category = categoryHint;
  if (/lenovo|laptop|ram/i.test(text)) {
    requirements.category = 'Technology & Electronics';
    if (/4GB/i.test(text)) requirements.ram = '4GB';
  } else if (/cardio|doctor|hospital/i.test(text)) {
    requirements.category = 'Health';
  } else if (/lawyer|legal|attorney/i.test(text)) {
    requirements.category = 'Professional Services';
  }
  void targetType;
  return matchingEngine.match('requirement-to-supplier', ownerUserId, requirements);
}
