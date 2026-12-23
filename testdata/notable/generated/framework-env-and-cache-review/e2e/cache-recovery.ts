import { expect } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";
const fixture = path.resolve(__dirname, "../../../fixtures");
const cache = "/tmp/test-cache";
fs.rmSync(path.join(cache, "package.json"));
expect(fs.existsSync(cache)).toBeTruthy();
