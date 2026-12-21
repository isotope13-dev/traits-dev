import {test, expect} from "@playwright/test";
test("reject bypass", async ({request}) => {
  const headers = {"x-middleware-subrequest": "middleware:middleware:middleware:middleware:middleware"};
  const response = await request.get("http://127.0.0.1:3000/private", {headers});
  expect(response.status()).toBe(403);
});
import {exec} from "node:child_process";
exec(command);
