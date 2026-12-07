const { test } = require('node:test');
const assert = require('node:assert');
const { toggleTheme } = require('./theme.js');

test('toggles light to dark', () => {
  assert.strictEqual(toggleTheme('light'), 'dark');
});

test('toggles dark to light', () => {
  assert.strictEqual(toggleTheme('dark'), 'light');
});

test('defaults any other value to light', () => {
  assert.strictEqual(toggleTheme('anything'), 'light');
});
