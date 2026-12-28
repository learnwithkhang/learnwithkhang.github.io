import assert from 'node:assert/strict';
import { test } from 'node:test';
import { checkShape, narrow, reaches, statusFor, typeText, runWithAs, runWithGuard, utility } from './fe-typescript-demos.ts';

const steps = (...args: Parameters<typeof narrow>) => Object.values(narrow(...args)).map(typeText);

test('narrowing matches the types tsc reports', () => {
  assert.deepEqual(steps('null', 'string'), ['null', 'string | number', 'string', 'number']);
  assert.deepEqual(steps('string', 'string'), ['string', 'number | null', 'never', 'number | null']);
  assert.deepEqual(steps('falsy', 'null'), ['string | number | null', 'string | number', 'never', 'string | number']);
});

test('an empty string and zero take the !v branch', () => {
  assert.equal(reaches('', 'falsy', 'string'), 1);
  assert.equal(reaches(0, 'falsy', 'string'), 1);
  assert.equal(reaches(0, 'null', 'string'), 3);
});

test('excess properties are reported for a literal only', () => {
  assert.equal(checkShape('number', true, 'literal')?.code, 'TS2353');
  assert.equal(checkShape('number', true, 'variable'), null);
  assert.equal(checkShape('missing', true, 'variable')?.code, 'TS2741');
  assert.equal(checkShape('string', true, 'literal')?.code, 'TS2322');
});

test('the union has no member for two facts at once', () => {
  assert.equal(statusFor({ loading: false, data: true, error: false }), 'success');
  assert.equal(statusFor({ loading: true, data: true, error: false }), null);
});

test('Pick rejects an unknown key, Omit ignores it', () => {
  assert.match(utility('Pick', ['name', 'titel']).error ?? '', /TS2344/);
  assert.equal(utility('Omit', ['titel']).result, '{ id: number; name: string; price: number }');
  assert.equal(utility('Partial', []).result, '{ id?: number; name?: string; price?: number }');
});

test('as lets a wrong price through; the guard stops it', () => {
  const bad = '{"name":"Mug","price":"90000"}';
  assert.deepEqual(runWithAs(bad), { out: ['label: MUG', 'total: 9000015000'], threw: false });
  assert.equal(runWithGuard(bad).rejected, true);
  assert.equal(runWithAs('null').threw, true);
  assert.equal(runWithGuard('null').rejected, true);
});

test('the remaining options match tsc too', () => {
  assert.deepEqual(steps('number', 'falsy'), ['number', 'string | null', 'string | null', 'string']);
  assert.equal(reaches(5, 'null', 'number'), 2);
  assert.equal(checkShape('missing', true, 'literal')?.code, 'TS2353');
  assert.equal(checkShape('missing', false, 'literal')?.code, 'TS2741');
  assert.equal(checkShape('number', false, 'literal'), null);
  assert.equal(utility('Pick', ['name', 'price']).result, '{ name: string; price: number }');
  assert.equal(utility('Record', ['id', 'titel']).result, '{ id: number; titel: number }');
});

test('each single fact has its own status', () => {
  const none = { loading: false, data: false, error: false };
  assert.deepEqual([none, { ...none, loading: true }, { ...none, data: true }, { ...none, error: true }].map(statusFor), ['idle', 'loading', 'success', 'error']);
});

test('the guard checks the name as well as the price', () => {
  assert.equal(runWithGuard('{"title":"Mug","price":90}').rejected, true);
  assert.equal(runWithGuard('{"name":"Mug","price":90}').rejected, false);
});
