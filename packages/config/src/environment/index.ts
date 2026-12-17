export type ServerEnvironment = {
  nodeEnv: 'development' | 'test' | 'production';
  appBaseUrl: string;
  databaseUrl: string | undefined;
  authSecret: string | undefined;
  aiProvider: string | undefined;
  aiApiKey: string | undefined;
  paymentProvider: string | undefined;
  paymentApiKey: string | undefined;
  logLevel: 'debug' | 'info' | 'warn' | 'error';
};

function optionalEnvironmentValue(name: 'DATABASE_URL' | 'AUTH_SECRET' | 'AI_PROVIDER' | 'AI_API_KEY' | 'PAYMENT_PROVIDER' | 'PAYMENT_API_KEY'): string | undefined {
  const value = process.env[name]?.trim();
  return value ? value : undefined;
}

export function getServerEnvironment(): ServerEnvironment {
  if (typeof window !== 'undefined') {
    throw new Error('Server environment configuration cannot be read by client code');
  }

  const nodeEnv = process.env.NODE_ENV;
  const normalizedNodeEnv = nodeEnv === 'test' || nodeEnv === 'production' ? nodeEnv : 'development';
  const logLevel = process.env.LOG_LEVEL;

  return {
    nodeEnv: normalizedNodeEnv,
    appBaseUrl: process.env.APP_BASE_URL?.trim() || 'http://localhost:3000',
    databaseUrl: optionalEnvironmentValue('DATABASE_URL'),
    authSecret: optionalEnvironmentValue('AUTH_SECRET'),
    aiProvider: optionalEnvironmentValue('AI_PROVIDER'),
    aiApiKey: optionalEnvironmentValue('AI_API_KEY'),
    paymentProvider: optionalEnvironmentValue('PAYMENT_PROVIDER'),
    paymentApiKey: optionalEnvironmentValue('PAYMENT_API_KEY'),
    logLevel: logLevel === 'debug' || logLevel === 'warn' || logLevel === 'error' ? logLevel : 'info',
  };
}
