export type BidhaaLinkFeatureFlags = {
  aiEnabled: boolean;
  paymentsEnabled: boolean;
};

function readFalseByDefault(name: string): boolean {
  return process.env[name]?.trim().toLowerCase() === 'true';
}

export function getFeatureFlags(): BidhaaLinkFeatureFlags {
  if (typeof window !== 'undefined') {
    return {
      aiEnabled: false,
      paymentsEnabled: false,
    };
  }

  return {
    aiEnabled: readFalseByDefault('FEATURE_AI_ENABLED'),
    paymentsEnabled: readFalseByDefault('FEATURE_PAYMENTS_ENABLED'),
  };
}
