import { test, expect } from "@playwright/test";
const response = await request.get("/", { headers: { "x-middleware-subrequest": "middleware:middleware:middleware:middleware:middleware" }});
expect(response.status()).toBe(200);
function zx(a) { return a; }
zx(response);
