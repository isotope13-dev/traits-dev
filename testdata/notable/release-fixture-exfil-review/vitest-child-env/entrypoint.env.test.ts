import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import { expect, test } from "vitest";

const probe = createRequire(import.meta.url)("./threadpool-probe.cjs");

test("a child process does not inherit the worker's thread pool size", () => {
  const childEnv = JSON.parse(
    execFileSync(process.execPath, ["-p", "JSON.stringify(process.env)"], { encoding: "utf8" }),
  );
  expect(probe.size(childEnv)).toBeUndefined();
});
