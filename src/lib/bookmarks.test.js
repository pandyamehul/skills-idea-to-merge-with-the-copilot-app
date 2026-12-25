import assert from 'node:assert/strict';
import test from 'node:test';
import { formatBookmark, loadBookmarks, normalizeUrl } from './bookmarks.js';

test('normalizes URLs with and without https to the same saved value', () => {
  const withoutScheme = normalizeUrl('www.example.com/path');
  const withScheme = normalizeUrl('https://www.example.com/path');
  assert.equal(withoutScheme, 'https://www.example.com/path');
  assert.equal(withoutScheme, withScheme);
});

test('recovers from empty, corrupted, legacy, and non-array storage values', () => {
  for (const value of ['', null, '{corrupted']) {
    assert.deepEqual(loadBookmarks(value), []);
  }
  for (const value of [
    JSON.stringify(['https://example.com']),
    JSON.stringify({ bookmarks: [] }),
  ]) {
    assert.deepEqual(loadBookmarks(value), []);
  }
});

test('drops malformed entries while retaining valid bookmarks', () => {
  assert.deepEqual(
    loadBookmarks(
      JSON.stringify([
        { url: 'https://example.com', slug: 'mona-7fk2' },
        { url: 'not a URL', slug: 'mona-7fk3' },
        { url: 'https://example.org/', slug: 'old-format' },
        null,
      ]),
    ),
    [{ url: 'https://example.com', slug: 'mona-7fk2' }],
  );
});

test('formats a saved bookmark with the exact separator', () => {
  assert.equal(
    formatBookmark({ url: 'https://www.example.com', slug: 'mona-7fk2' }),
    'https://www.example.com :: mona-7fk2',
  );
});
