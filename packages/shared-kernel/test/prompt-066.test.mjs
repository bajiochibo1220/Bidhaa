import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';

import { SharedImmutableAuditLog } from '../src/audit/index.ts';

const appendable = (overrides = {}) => ({
  logId: 'audit-066-1',
  actorId: 'user-066',
  actorType: 'user',
  action: 'login',
  entityType: 'session',
  entityId: 'session-066',
  category: 'auth',
  changes: { before: null, after: { status: 'active' } },
  ipAddress: '127.0.0.1',
  deviceInfo: { type: 'phone' },
  userAgent: 'source-bounded-test',
  metadata: { prompt: 66 },
  createdAt: '2026-12-15T00:00:00.000Z',
  ...overrides,
});

test('Prompt 066 audit entries preserve exact fields and remain immutable', () => {
  const audit = new SharedImmutableAuditLog();
  const entry = audit.append(appendable());
  assert.equal(entry.actorType, 'user');
  assert.equal(entry.ipAddress, '127.0.0.1');
  assert.deepEqual(entry.changes, { before: null, after: { status: 'active' } });
  assert.throws(() => { entry.action = 'logout'; }, TypeError);
  assert.throws(() => audit.update?.('audit-066-1', {}), TypeError);
  assert.throws(() => audit.remove?.('audit-066-1'), TypeError);
});

test('Prompt 066 audit query supports self, admin scope, compliance, date and entity filters', () => {
  const audit = new SharedImmutableAuditLog();
  audit.append(appendable());
  audit.append(appendable({ logId: 'audit-066-2', actorId: 'admin-066', actorType: 'admin', action: 'permission_change', entityType: 'sub-admin', entityId: 'admin-067', category: 'admin', createdAt: '2026-12-15T02:00:00.000Z' }));

  assert.equal(audit.list({ scope: 'self', requesterId: 'user-066' }).length, 1);
  assert.equal(audit.list({ scope: 'admin', requesterId: 'admin-066', category: 'admin' }).length, 1);
  assert.equal(audit.list({ scope: 'compliance', requesterId: 'compliance-066' }).length, 2);
  assert.equal(audit.list({ scope: 'compliance', requesterId: 'compliance-066', category: 'auth', action: 'login', entityType: 'session', entityId: 'session-066', from: '2026-12-15T00:00:00.000Z', to: '2026-12-15T01:00:00.000Z' }).length, 1);
});

test('Prompt 066 audit invalid input and unauthorized scope fail closed', () => {
  const audit = new SharedImmutableAuditLog();
  assert.throws(() => audit.append(appendable({ actorType: 'other' })), /actorType|role/i);
  assert.throws(() => audit.append(appendable({ action: '' })), /required/i);
  assert.deepEqual(audit.list({ scope: 'self', requesterId: '   ' }), []);
  assert.deepEqual(audit.list({ scope: 'admin', requesterId: 'admin-066', category: undefined }), []);
  assert.throws(() => audit.append(appendable({ createdAt: 'not-a-date' })), /createdAt|date/i);
});

test('Prompt 066 PostgreSQL migration enforces append-only audit storage', () => {
  const migration = readFileSync(new URL('../../database/prisma/migrations/20261215000300_prompt066_audit_log/migration.sql', import.meta.url), 'utf8');
  assert.match(migration, /BEFORE UPDATE OR DELETE ON "AuditLog"/);
  assert.match(migration, /AuditLog is append-only/);
});
