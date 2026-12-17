#!/bin/bash
# Publish a list of historical versions of this package
set -e

VERSIONS=(
  "0.1.0"
  "0.1.1"
  "0.2.0"
  "0.2.1"
  "0.3.0"
  "0.3.1"
  "0.4.0"
  "0.5.0"
)

for v in "${VERSIONS[@]}"; do
  echo "--- Publishing $v ---"
  node -e "
    const fs = require('fs');
    const pkg = JSON.parse(fs.readFileSync('package.json', 'utf-8'));
    pkg.version = '$v';
    fs.writeFileSync('package.json', JSON.stringify(pkg, null, 2) + '\n');
  "
  npm publish --access public 2>&1 || echo "  (already exists or error, continuing)"
  sleep 2
done
