// Debundler input test: a dynamic import of a reserved test host.
const expr = () => import("https://example.test/diagram.mjs");
export default expr;
