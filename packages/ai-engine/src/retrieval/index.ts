export interface RetrievalDocument {
  readonly id: string;
  readonly text: string;
  readonly metadata?: Readonly<Record<string, string>>;
}

export interface RetrievalQuery {
  readonly text: string;
  readonly limit?: number;
}

export interface RetrievalResult {
  readonly document: RetrievalDocument;
  readonly score: number;
}

export interface RetrievalProvider {
  search(query: RetrievalQuery): readonly RetrievalResult[];
}

export function validateRetrievalQuery(query: RetrievalQuery): RetrievalQuery {
  if (query.text.trim().length === 0) {
    throw new Error('Retrieval query text must not be empty');
  }
  if (query.limit !== undefined && (!Number.isInteger(query.limit) || query.limit < 1)) {
    throw new Error('Retrieval limit must be a positive integer');
  }
  return query;
}
