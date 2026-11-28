const test = require('node:test');
const assert = require('node:assert');
const { resolveCommand } = require('../services/parserService');

const cases = [
  ['Project A do din late ho gaya', {}, 'CONFIRM', { project: 'A', intent: 'DELAY', days: 2 }],
  ['Project C ka material aa gaya', {}, 'CONFIRM', { project: 'C', intent: 'RECEIVED', days: null }],
  ['Project A delay',  {}, 'NEED_DAYS',    { project: 'A', intent: 'DELAY', days: null }],
  ['delay 2 days',     {}, 'NEED_PROJECT', { project: null, intent: 'DELAY', days: 2 }],
  ['kuch bhi random',  {}, 'UNCLEAR',      { project: null, intent: null, days: null }],
  ['2',  { project: 'A', intent: 'DELAY', days: null }, 'CONFIRM', { project: 'A', intent: 'DELAY', days: 2 }],
  ['do', { project: 'A', intent: 'DELAY', days: null }, 'CONFIRM', { project: 'A', intent: 'DELAY', days: 2 }],
  ['B',  { project: null, intent: 'DELAY', days: 2 },  'CONFIRM', { project: 'B', intent: 'DELAY', days: 2 }],
];

for (const [text, context, status, data] of cases) {
  test(`"${text}" with ${JSON.stringify(context)}`, () => {
    const result = resolveCommand(text, context);
    assert.strictEqual(result.status, status);
    assert.deepStrictEqual(result.data, data);
  });
}