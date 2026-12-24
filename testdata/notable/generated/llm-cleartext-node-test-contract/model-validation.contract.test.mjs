import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateEndpoint } from '../../src/llm-validator/endpoint.js';

// Contract checks: a plain-HTTP base URL is accepted or rejected as the page states.
const BASE = 'http://llm.acme-corp.net/v1/chat/completions';

test('plain-HTTP base URL is rejected outside loopback', () => {
  const result = validateEndpoint({ base: BASE, key: 'k' });
  assert.equal(result.ok, false);
});
