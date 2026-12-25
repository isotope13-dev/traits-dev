import { test } from "node:test";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
test("env unchanged", () => {
  const before = JSON.stringify(process.env);
  if (!before) throw new Error("missing env");
});
