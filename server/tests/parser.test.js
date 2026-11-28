const test = require('node:test');
const assert = require('node:assert');
const { parseCommand } = require('../services/parserService');

const cases = [
    ['Project A do din late ho gaya', { project: 'A', intent: 'DELAY', days: 2 }],
    ['project B ka material 3 din delay hai', { project: 'B', intent: 'DELAY', days: 3 }],
    ['Project C ka material aa gaya', { project: 'C', intent: 'RECEIVED', days: null }],
    ['प्रोजेक्ट ए दो दिन लेट', { project: 'A', intent: 'DELAY', days: 2 }],
    ['Project A delay', { project: 'A', intent: 'DELAY', days: null }],
    ['delay 2 days', { project: null, intent: 'DELAY', days: 2 }],
    ['Project D do din late', { project: null, intent: 'DELAY', days: 2 }],
    ['kuch bhi random', { project: null, intent: null, days: null }],
    ['project A kar do', { project: 'A', intent: null, days: null }],
    ['project B teen din kar do', { project: 'B', intent: null, days: 3 }],
    ['project B teen din delay', { project: 'B', intent: 'DELAY', days: 3 }],

];

for (const [text, expected] of cases) {
    test(`"${text}"`, () => {
        assert.deepStrictEqual(parseCommand(text), expected);
    });
}