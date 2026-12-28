import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { shortTitle, normalizeSearch, formatHours } from './blog-index.ts';

test('shortTitle', () => {
  assert.equal(shortTitle('Replication: what users see'), 'Replication');
  assert.equal(shortTitle('No colon'), 'No colon');
  // "Interview round:" is the same on many posts, so the part after it is kept
  assert.equal(shortTitle('Interview round: why is the balance wrong?'), 'Why is the balance wrong?');
  assert.equal(shortTitle('Interview round 1: arrays and hash tables'), 'Arrays and hash tables');
  assert.equal(shortTitle('Phỏng vấn thử: vì sao số dư bị sai?'), 'Vì sao số dư bị sai?');
  assert.equal(shortTitle('Phỏng vấn thử trọn buổi: đề chung'), 'Đề chung');
});

test('normalizeSearch', () => {
  assert.equal(normalizeSearch('Bản SAO  đúng'), 'ban sao dung');
  assert.equal(normalizeSearch('BẢN'), 'ban');
});

test('formatHours', () => {
  assert.equal(formatHours(570), '9.5h');
  assert.equal(formatHours(60), '1h');
  assert.equal(formatHours(25), '0.4h');
});

test('every post has a cover', () => {
  const dir = path.join(import.meta.dirname, '../content/blog');
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.mdx'))) {
    const src = fs.readFileSync(path.join(dir, f), 'utf8');
    const m = src.match(/^cover:\s*"([^"]+)"\s*$/m);
    assert.ok(m, `${f} has no cover`);
    assert.ok(fs.existsSync(path.resolve(dir, m[1])), `${f}: cover file missing: ${m[1]}`);
    assert.match(src, /^cover_alt:\s*"[^"]+"/m, `${f} has no cover_alt`);
  }
});
