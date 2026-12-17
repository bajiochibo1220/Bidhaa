export interface MatchCandidate {
  readonly id: string;
  readonly attributes: Readonly<Record<string, number | boolean | string>>;
}

export interface MatchRequest {
  readonly target: MatchCandidate;
  readonly candidates: readonly MatchCandidate[];
  readonly limit?: number;
}

export interface MatchResult {
  readonly candidate: MatchCandidate;
  readonly score: number;
}

export function scoreExactMatches(target: MatchCandidate, candidate: MatchCandidate): number {
  const keys = Object.keys(target.attributes);
  if (keys.length === 0) return 0;

  const matches = keys.filter((key) => target.attributes[key] === candidate.attributes[key]).length;
  return matches / keys.length;
}

export function rankCandidates(request: MatchRequest): readonly MatchResult[] {
  if (request.limit !== undefined && (!Number.isInteger(request.limit) || request.limit < 1)) {
    throw new Error('Match limit must be a positive integer');
  }

  const limit = request.limit ?? request.candidates.length;
  return request.candidates
    .map((candidate) => ({ candidate, score: scoreExactMatches(request.target, candidate) }))
    .sort((left, right) => right.score - left.score)
    .slice(0, limit);
}
