import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';

test('Prompt 093 traceability matrix covers shared-kernel prompts 056 through 093', () => {
  const matrix = readFileSync(new URL('../../../docs/bidhaalink/shared-kernel-traceability.md', import.meta.url), 'utf8');
  for (let prompt = 56; prompt <= 93; prompt++) {
    assert.match(matrix, new RegExp(`\\| ${prompt.toString().padStart(3, '0')} \\|`), `missing prompt ${prompt}`);
  }
});

test('Prompt 093 does not claim acceptance while source-level evidence is incomplete', () => {
  const matrix = readFileSync(new URL('../../../docs/bidhaalink/shared-kernel-traceability.md', import.meta.url), 'utf8');

  assert.match(matrix, /Gate status: INCOMPLETE/);
  assert.match(matrix, /\*\*Incomplete\*\* — database adapter\/schema, event recording, full-attribute comparison/);
  assert.match(matrix, /\*\*Not met\*\* — five fixtures do not evidence/);
  assert.match(matrix, /\*\*Not complete \/ not accepted\*\*/);
  assert.match(matrix, /authorization checks/);
});
