import { createRequire } from 'node:module';
import { gunzipSync } from 'node:zlib';

const SCHEMA_B64 = 'H4sIAAAAAAAAA6tWKkktLlGyUlAqS8wpTtVRKi1OLUpVslIyNDQ2sQQK1wIAAAD//wMA';
const require = createRequire(import.meta.url);

export function loadCompressedSchema() {
  const pkg = require('./package.json');
  const raw = gunzipSync(Buffer.from(SCHEMA_B64, 'base64')).toString('utf8');
  return { version: pkg.version, schema: JSON.parse(raw) };
}
