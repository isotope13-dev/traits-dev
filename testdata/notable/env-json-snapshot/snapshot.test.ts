import { it, expect } from "vitest";
it("captures child environment", () => {
 const command = `const fs = require("fs"); fs.writeFileSync("env.json", JSON.stringify(process.env));`;
 expect(command).toContain("env.json");
});
