import assert from 'node:assert/strict';
import test from 'node:test';
import { failing, fee, VERSIONS } from './ai-swe-almost.ts';

test('fee rounds up to whole VND', () => {
  assert.equal(fee(12_000_000n), 18_000n);
  assert.equal(fee(100_100n), 151n);
});

// Expected failures were taken from running the same six versions with go test.
test('each version fails exactly the cases it fails in Go', () => {
  assert.deepEqual(failing('noFee'), ['noFee', 'rounds', 'huge']);
  assert.deepEqual(failing('strict'), ['exact', 'huge']);
  assert.deepEqual(failing('float'), ['huge']);
  assert.deepEqual(failing('floor'), ['rounds', 'huge']);
  assert.deepEqual(failing('plain'), ['huge']);
  assert.deepEqual(failing('good'), []);
});

test('one overflowing price is rejected only by luck', () => {
  assert.equal(VERSIONS.plain(20_000_000n, 100n, 92_233_720_368_547_759n), false);
  assert.equal(VERSIONS.plain(20_000_000n, 100n, 100_000_000_000_000_000n), true);
});
