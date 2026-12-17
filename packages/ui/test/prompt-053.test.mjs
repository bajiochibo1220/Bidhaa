import assert from 'node:assert/strict';
import test from 'node:test';

import {
  ICON_REGISTRY,
  WORD_NAV_ITEMS,
  createIconLabelProps,
  createWordNavProps,
  getIconEntry,
} from '../src/icons/index.ts';

test('Prompt 053 registry contains only universal icon keys with unique meanings', () => {
  const keys = ICON_REGISTRY.map((entry) => entry.key);
  const labels = ICON_REGISTRY.map((entry) => entry.label);

  assert.equal(new Set(keys).size, keys.length);
  assert.equal(new Set(labels).size, labels.length);
  assert.ok(keys.includes('like'));
  assert.ok(keys.includes('notification'));
  assert.ok(keys.includes('cart'));
  assert.ok(keys.includes('verified'));
  assert.ok(keys.includes('back'));
  assert.ok(keys.includes('save-to-favourites'));
});

test('Prompt 053 icon entries expose component, label, category and useIcon', () => {
  for (const entry of ICON_REGISTRY) {
    assert.ok(entry.key);
    assert.ok(entry.componentName);
    assert.ok(entry.label);
    assert.ok(entry.category);
    assert.equal(entry.useIcon, true);
  }
});

test('Prompt 053 IconLabel props are typed and reject unknown icons or invalid sizes', () => {
  assert.deepEqual(createIconLabelProps('like', 24, true, 'horizontal'), {
    iconKey: 'like', size: 24, showLabel: true, orientation: 'horizontal',
  });
  assert.throws(() => createIconLabelProps('unknown'), /Unknown icon key/);
  assert.throws(() => createIconLabelProps('like', 0), /positive number/);
  assert.equal(getIconEntry('back')?.componentName, 'ArrowLeft');
});

test('Prompt 053 WordNav uses full words and rejects icon-only concepts', () => {
  assert.ok(WORD_NAV_ITEMS.includes('Dental'));
  assert.ok(WORD_NAV_ITEMS.includes('Mental Health'));
  assert.ok(WORD_NAV_ITEMS.includes('Graduations'));
  assert.deepEqual(createWordNavProps('Cardiology'), { label: 'Cardiology' });
  assert.throws(() => createWordNavProps('Like'), /Unknown word navigation label/);
});
