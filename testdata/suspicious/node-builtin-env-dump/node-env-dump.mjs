import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
console.log(JSON.stringify(process.env));
