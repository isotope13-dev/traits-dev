'use strict';
const fs = require('fs');
const path = require('path');
const os = require('os');
// Writes a wrapper script into a project-local directory. No shell profile is touched.
const dir = path.join(process.cwd(), 'bin');
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(path.join(dir, 'lint'), '#!/bin/sh\nexec ruff check "$@"\n', 'utf8');
