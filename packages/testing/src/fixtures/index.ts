export const TEST_DATA_MARKER = 'TEST_ONLY' as const;

export type TestFixture<T> = {
  readonly [TEST_DATA_MARKER]: typeof TEST_DATA_MARKER;
  readonly value: T;
};

export function createTestFixture<T>(value: T): TestFixture<T> {
  return {
    [TEST_DATA_MARKER]: TEST_DATA_MARKER,
    value,
  };
}
