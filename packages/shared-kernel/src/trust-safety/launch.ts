export interface TrustSafetyLaunchCheck {
  readonly name: string;
  readonly status: 'passed' | 'failed' | 'unconfigured';
  readonly critical: boolean;
}

export interface TrustSafetyLaunchResult {
  readonly launchAllowed: boolean;
  readonly blockers: readonly string[];
  readonly checks: readonly TrustSafetyLaunchCheck[];
}

export function evaluateTrustSafetyLaunch(checks: readonly TrustSafetyLaunchCheck[]): TrustSafetyLaunchResult {
  const blockers = checks
    .filter((check) => check.critical && check.status !== 'passed')
    .map((check) => check.name);
  return Object.freeze({
    launchAllowed: blockers.length === 0,
    blockers: Object.freeze([...blockers]),
    checks: Object.freeze(checks.map((check) => Object.freeze({ ...check }))),
  });
}
