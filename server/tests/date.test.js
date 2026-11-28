const test = require('node:test');
const assert = require('node:assert');
const { addDays } = require('../services/projectService');

test('adds days inside a month', () => {
  assert.strictEqual(addDays('2026-12-05', 2), '2026-12-07');
});

test('crosses month and year boundary', () => {
  assert.strictEqual(addDays('2026-12-30', 3), '2027-01-02');
});