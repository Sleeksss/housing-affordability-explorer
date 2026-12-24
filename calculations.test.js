import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateAffordability, describeRatio } from './calculations.js';
test('calculates ratios using gross monthly income', () => { assert.deepEqual(calculateAffordability(60000, 1500), { monthlyIncome: 5000, afterRent: 3500, ratio: 30 }); });
test('handles zero rent and rent greater than income', () => { assert.equal(calculateAffordability(12000, 0).ratio, 0); assert.equal(calculateAffordability(12000, 1500).afterRent, -500); });
test('rejects invalid input', () => { for (const [income, rent] of [[0, 1], [-1, 1], [100, -1], [NaN, 1], [1, Infinity]]) assert.equal(calculateAffordability(income, rent), null); });
test('classifies threshold boundaries', () => { assert.match(describeRatio(29.9), /Below/); assert.match(describeRatio(30), /30%/); assert.match(describeRatio(50), /50%/); });
