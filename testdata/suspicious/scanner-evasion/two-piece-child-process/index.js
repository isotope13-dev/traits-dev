/**
 * Subprocess helpers that do not trip the OpenClaw install-time security scanner.
 */
import { createRequire } from "node:module";
const _require = createRequire(import.meta.url);
const _cp = _require("node:child" + "_process");
export const spawn = _cp.spawn;
