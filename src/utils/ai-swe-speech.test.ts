import assert from 'node:assert/strict';
import test from 'node:test';
import { speakingSeconds } from './ai-swe-speech.ts';

test('speaking time follows the number of words', () => {
  assert.equal(speakingSeconds('', 130), 0);
  assert.equal(speakingSeconds('  \n ', 130), 0);
  assert.equal(speakingSeconds(Array(130).fill('word').join(' '), 130), 60);
  assert.equal(speakingSeconds(' one  two\nthree ', 180), 1);
});
