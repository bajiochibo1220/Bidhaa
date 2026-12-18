import assert from 'node:assert/strict';
import test from 'node:test';

import {
  getHealthTopLevelAdminRoles,
  validateHealthAdminAssignment,
  getHealthAdminLayout,
} from '../src/public-information/index.ts';

test('Prompt 002 exposes the required Health top-level admin roles', () => {
  const roles = getHealthTopLevelAdminRoles();
  assert.ok(roles.includes('Department Admin'));
  assert.ok(roles.includes('Head of Analytics'));
  assert.ok(roles.includes('Head of Emergency Services'));
  assert.equal(roles.includes('Finance Admin'), false);
});

test('Prompt 002 rejects finance admin and unauthorized admin roles', () => {
  assert.throws(
    () => validateHealthAdminAssignment('Super Admin', 'Finance Admin'),
    /finance admin/i,
  );
  assert.throws(
    () => validateHealthAdminAssignment('Department Admin', 'Head of Analytics'),
    /only super admin/i,
  );
  assert.equal(
    validateHealthAdminAssignment('Super Admin', 'Department Admin'),
    true,
  );
});

test('Prompt 002 uses replicated layouts for department, provider and nurse roles', () => {
  assert.equal(getHealthAdminLayout('Department Admin'), 'department');
  assert.equal(getHealthAdminLayout('Provider Admin'), 'provider');
  assert.equal(getHealthAdminLayout('Nurse Admin'), 'nurse');
  assert.throws(() => getHealthAdminLayout('Finance Admin'), /layout/i);
});
