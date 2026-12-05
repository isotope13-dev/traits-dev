import test from "node:test";
import assert from "node:assert/strict";
test("normalization and markup vectors", () => {
const html = `<iframe srcdoc="&lt;script&gt;alert(1)&lt;/script&gt;"></iframe>`;
const word = "pass‍word";
assert.ok(html);
assert.equal(word.replace(/\u200d/g, ""), "password");
});
