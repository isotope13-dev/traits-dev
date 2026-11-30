import { test } from "node:test";
import assert from "node:assert/strict";
test("escapes image markup", () => {
 const html = escape('"><img src=x onerror=alert(1)>');
 assert.doesNotMatch(html, /<script>|<img src=x/);
});
