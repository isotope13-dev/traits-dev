import test from 'node:test';
import assert from 'node:assert/strict';
import { parseShareUri } from '../lib/share-routes.mjs';

test('share routes reject a javascript URL in the query', () => {
  const share = parseShareUri('app://open?dest=share&title=Note&url=javascript%3Aalert(1)');
  assert.equal(share.url, '');
});
