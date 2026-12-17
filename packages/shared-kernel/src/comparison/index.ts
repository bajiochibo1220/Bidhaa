export interface ComparableAttribute {
  readonly name: string;
  readonly value: unknown;
}

export interface ComparisonRow {
  readonly entityId: string;
  readonly attributes: readonly ComparableAttribute[];
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function sameValue(left: unknown, right: unknown, seen = new WeakMap<object, WeakSet<object>>()): boolean {
  if (Object.is(left, right)) return true;
  if (typeof left !== 'object' || left === null || typeof right !== 'object' || right === null) return false;

  const compared = seen.get(left);
  if (compared?.has(right)) return true;
  if (compared) compared.add(right);
  else seen.set(left, new WeakSet([right]));

  if (Array.isArray(left) || Array.isArray(right)) {
    return Array.isArray(left) && Array.isArray(right) &&
      left.length === right.length &&
      left.every((value, index) => sameValue(value, right[index], seen));
  }

  if (!isRecord(left) || !isRecord(right)) return false;
  const leftKeys = Object.keys(left);
  const rightKeys = Object.keys(right);
  return leftKeys.length === rightKeys.length &&
    leftKeys.every((key) => Object.hasOwn(right, key) && sameValue(left[key], right[key], seen));
}

export function buildSideBySideComparison(
  rows: readonly ComparisonRow[],
): readonly (readonly [string, readonly unknown[], boolean])[] {
  if (rows.length < 2 || rows.length > 4) throw new RangeError('Comparison requires between 2 and 4 entities');
  const names = [...new Set(rows.flatMap((row) => row.attributes.map((attribute) => attribute.name)))];
  return Object.freeze(names.map((name) => {
    const values = Object.freeze(rows.map((row) => row.attributes.find((attribute) => attribute.name === name)?.value ?? null));
    const hasDifferences = values.slice(1).some((value) => !sameValue(values[0], value));
    return Object.freeze([name, values, hasDifferences] as const);
  }));
}
