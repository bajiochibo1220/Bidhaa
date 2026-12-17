import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';

test('Prompt 084 requires explicit user authorization before starting the next module', () => {
  const prompt = readFileSync(new URL('../../../docs/bidhaalink/prompts/002-shared-kernel/prompt-084.md', import.meta.url), 'utf8');
  const traceability = readFileSync(new URL('../../../docs/bidhaalink/shared-kernel-traceability.md', import.meta.url), 'utf8');

  assert.match(prompt, /Say "NEXT"/);
  assert.match(prompt, /STOP; never advance automatically/);
  assert.match(traceability, /do not proceed to Document 003/i);
  assert.match(traceability, /explicitly accepts the gate/);
});
