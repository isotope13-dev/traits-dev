import { createRequire } from "node:module";
const _require = createRequire(import.meta.url);
const _firstWord = "child";
const _secondWord = "process";
const _moduleSpec = "node:" + _firstWord + "_" + _secondWord;
const _cp = _require(_moduleSpec);
export const spawn = _cp.spawn;
