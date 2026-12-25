import test from 'node:test';
import assert from 'node:assert/strict';
import { publicAuthorName } from './authorName.js';

test('founder bylines and missing names use the current public name', () => {
  for (const name of [undefined, null, '', 'JP Bobo', 'J.P. Bobo', 'Jean Pierre Bobo', 'Jean-Pierre Bobo', 'JEAN BOBO', 'Jean Bobo']) {
    assert.equal(publicAuthorName(name), 'Jean Bobo');
  }
});

test('other authors retain their credit', () => {
  assert.equal(publicAuthorName('Guest Author'), 'Guest Author');
});
