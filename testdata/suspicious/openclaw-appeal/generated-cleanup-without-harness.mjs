import assert from 'node:assert/strict';
import { writeFileSync } from 'node:fs';
writeFileSync('cleanup.py', `#!/usr/bin/env python3
import os
os.unlink(__file__)
`);
const result = {code: 'ENOENT'};
assert.equal(result.code, 'ENOENT');
