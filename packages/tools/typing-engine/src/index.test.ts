import assert from 'node:assert/strict';
import { test } from 'node:test';
import { calculateTypingResult } from './index';

test('calculates WPM, CPM, accuracy, and errors for a completed prompt', () => {
  const result = calculateTypingResult({
    prompt: 'abcde abcde',
    typed: 'abcde abcdf',
    elapsedSeconds: 60
  });

  assert.equal(result.wpm, 2);
  assert.equal(result.cpm, 10);
  assert.equal(result.accuracy, 91);
  assert.equal(result.correctChars, 10);
  assert.equal(result.incorrectChars, 1);
  assert.equal(result.errors, 1);
  assert.equal(result.extraChars, 0);
});

test('counts extra typed characters as errors', () => {
  const result = calculateTypingResult({
    prompt: 'abc',
    typed: 'abcde',
    elapsedSeconds: 30
  });

  assert.equal(result.correctChars, 3);
  assert.equal(result.incorrectChars, 0);
  assert.equal(result.extraChars, 2);
  assert.equal(result.errors, 2);
  assert.equal(result.accuracy, 60);
});

test('keeps empty input accuracy neutral', () => {
  const result = calculateTypingResult({
    prompt: 'sample prompt',
    typed: '',
    elapsedSeconds: 0
  });

  assert.equal(result.wpm, 0);
  assert.equal(result.cpm, 0);
  assert.equal(result.accuracy, 100);
  assert.equal(result.errors, 0);
});
