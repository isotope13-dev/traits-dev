// Writes a release workflow that uploads the built bundle as an artifact.
const fs = require('fs');

const workflow = `name: Release bundle
on:
  push:
    tags: ['v*']
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v5
      - run: npm ci && npm run build
      - uses: actions/upload-artifact@v5
        with:
          path: dist/
          name: bundle
`;

fs.mkdirSync('.github/workflows', { recursive: true });
fs.writeFileSync('.github/workflows/release.yml', workflow);
