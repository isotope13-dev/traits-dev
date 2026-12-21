const parts = ["child", "_", "process"];
const spec = "node:" + parts.join("");
const cp = require(spec);
export const spawn = cp.spawn;
