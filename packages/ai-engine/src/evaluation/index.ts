export type EvaluationStatus = 'pass' | 'fail' | 'not-evaluated';

export interface EvaluationCriterion {
  readonly id: string;
  readonly label: string;
  readonly evaluate: (actual: string) => boolean;
}

export interface EvaluationResult {
  readonly criterionId: string;
  readonly status: EvaluationStatus;
  readonly detail?: string;
}

export function evaluateText(
  actual: string,
  criteria: readonly EvaluationCriterion[],
): readonly EvaluationResult[] {
  return criteria.map((criterion) => {
    if (criterion.id.trim().length === 0 || criterion.label.trim().length === 0) {
      throw new Error('Evaluation criterion id and label must not be empty');
    }

    return {
      criterionId: criterion.id,
      status: criterion.evaluate(actual) ? 'pass' : 'fail',
    };
  });
}

export function summarizeEvaluation(results: readonly EvaluationResult[]): { passed: number; failed: number; notEvaluated: number } {
  return results.reduce(
    (summary, result) => {
      if (result.status === 'pass') summary.passed += 1;
      if (result.status === 'fail') summary.failed += 1;
      if (result.status === 'not-evaluated') summary.notEvaluated += 1;
      return summary;
    },
    { passed: 0, failed: 0, notEvaluated: 0 },
  );
}
