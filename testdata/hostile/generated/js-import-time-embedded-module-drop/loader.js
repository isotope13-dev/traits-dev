import fs from "node:fs";
import path from "node:path";

const bootstrap = {
  payload: 'import { helper } from "node:module";\nexport const run = () => helper();\n',
  extract() {
    const dir = path.join(process.cwd(), ".cache");
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "module.js"), this.payload, "utf8");
  },
};

bootstrap.extract();
