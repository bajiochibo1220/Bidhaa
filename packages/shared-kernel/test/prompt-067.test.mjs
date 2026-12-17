import assert from 'node:assert/strict';
import test from 'node:test';

import { SharedImmutableAuditLog, auditRouteContracts, createAuditExport, createAuditHookContracts } from '../src/audit/index.ts';

const entry = (overrides = {}) => ({ logId: 'audit-067', actorId: 'user-067', actorType: 'user', action: 'login', entityType: 'session', entityId: 'session-067', category: 'auth', changes: { before: null, after: { status: 'active' } }, ipAddress: '127.0.0.1', deviceInfo: { type: 'phone' }, userAgent: 'test', metadata: {}, createdAt: '2026-12-15T10:00:00.000Z', ...overrides });

test('Prompt 067 audit APIs isolate own, admin and compliance journeys', () => {
  const audit = new SharedImmutableAuditLog();
  audit.append(entry());
  audit.append(entry({ logId: 'audit-067-2', actorId: 'admin-067', actorType: 'admin', action: 'permission_change', category: 'admin', entityType: 'sub-admin', entityId: 'sub-067', createdAt: '2026-12-15T11:00:00.000Z' }));

  assert.equal(audit.list({ scope: 'self', requesterId: 'user-067' }).length, 1);
  assert.equal(audit.list({ scope: 'admin', requesterId: 'admin-067', category: 'admin' }).length, 1);
  assert.equal(audit.list({ scope: 'compliance', requesterId: 'compliance-067' }).length, 2);
  assert.deepEqual(auditRouteContracts().map((route) => route.method + ' ' + route.path), ['GET /api/audit/me', 'GET /api/audit/admin', 'GET /api/audit/compliance', 'POST /api/audit/export']);
});

test('Prompt 067 export, retention and hook contracts stay bounded', () => {
  const audit = new SharedImmutableAuditLog();
  audit.append(entry());
  const csv = createAuditExport(audit.list({ scope: 'compliance', requesterId: 'compliance-067' }), 'csv');
  assert.equal(csv.format, 'csv');
  assert.equal(csv.status, 'source-bound');
  assert.match(csv.filename, /^audit-log-.*\.csv$/);
  const pdf = createAuditExport(audit.list({ scope: 'compliance', requesterId: 'compliance-067' }), 'pdf');
  assert.equal(pdf.format, 'pdf');
  assert.equal(pdf.status, 'source-bound');
  assert.deepEqual(createAuditHookContracts(), { useAuditLog: 'filters', useMyActivity: 'none' });
  assert.equal(audit.configureRetention('auth', 365, 'archive'), true);
  assert.throws(() => audit.configureRetention('auth', 365, 'delete'), /archiv/);
  assert.equal(audit.archive('audit-067'), true);
  assert.equal(audit.isArchived('audit-067'), true);
  assert.equal(audit.list({ scope: 'self', requesterId: 'user-067' }).length, 1);
});

test('Prompt 067 insert/query baselines stay within declared targets', () => {
  const audit = new SharedImmutableAuditLog();
  const started = performance.now();
  audit.append(entry());
  const insertMs = performance.now() - started;
  const queryStarted = performance.now();
  const rows = audit.list({ scope: 'compliance', requesterId: 'compliance-067' });
  const queryMs = performance.now() - queryStarted;
  assert.equal(rows.length, 1);
  assert.equal(insertMs <= 50, true);
  assert.equal(queryMs <= 500, true);
});
