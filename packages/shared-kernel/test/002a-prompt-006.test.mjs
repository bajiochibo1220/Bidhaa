import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';

test('Prompt 6 moderation console exposes role-scoped report decisions and audit evidence', () => {
  const page = readFileSync(new URL('../../../apps/web/app/admin/page.tsx', import.meta.url), 'utf8');
  const api = readFileSync(new URL('../../../apps/web/app/api/admin/reports/route.ts', import.meta.url), 'utf8');
  const auth = readFileSync(new URL('../../../apps/web/app/api/admin/_auth.ts', import.meta.url), 'utf8');

  assert.match(page, /Reports/);
  assert.match(page, /Dismiss/);
  assert.match(page, /Remove post/);
  assert.match(page, /Record account action/);
  assert.match(api, /resolveAdminActor/);
  assert.match(api, /auditLog\.create/);
  assert.match(auth, /role !== 'admin'/);
});
