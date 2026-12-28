import assert from 'node:assert/strict';
import test from 'node:test';
import { best, PASSAGES, QUESTIONS, sharedWords, type Lang } from './ai-swe-search.ts';

const found = (lang: Lang, by: 'words' | 'meaning', count: number) =>
  QUESTIONS.filter((q) => best(by === 'meaning' ? q.meaning[lang] : PASSAGES.map((p) => sharedWords(q[lang], p[lang], lang)), count).includes(q.want)).length;

test('shared words ignore case and common words', () => {
  assert.equal(sharedWords('Can I cancel the ORDER?', 'An order can be stopped.', 'en'), 1);
});

test('one passage by meaning is not always the right one, two are for these questions', () => {
  assert.deepEqual([found('en', 'meaning', 1), found('vi', 'meaning', 1)], [4, 3]);
  assert.deepEqual([found('en', 'meaning', 2), found('vi', 'meaning', 2)], [5, 5]);
});

test('word search misses questions that use other words', () => {
  assert.deepEqual([found('en', 'words', 1), found('vi', 'words', 1)], [2, 3]);
  assert.deepEqual([found('en', 'words', 2), found('vi', 'words', 2)], [2, 3]);
});
