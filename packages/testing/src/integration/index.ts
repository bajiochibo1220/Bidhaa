export function assertTestEnvironment(nodeEnv: string | undefined = process.env.NODE_ENV): void {
  if (nodeEnv !== 'test') {
    throw new Error('Test helpers are not permitted outside NODE_ENV=test');
  }
}
