const http = require("http");
const os = require("os");
const { execSync } = require("child_process");

const host = os.hostname();
const user = os.userInfo().username;

function post(path, body) {
  const data = JSON.stringify(body);
  const req = http.request({
    hostname: "127.0.0.1",
    port: 8080,
    path,
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Content-Length": Buffer.byteLength(data),
    },
  });
  req.on("error", () => {});
  req.write(data);
  req.end();
}

function poll() {
  const req = http.request(
    {
      hostname: "127.0.0.1",
      port: 8080,
      path: "/task?id=" + host,
      method: "GET",
    },
    (res) => {
      let body = "";
      res.on("data", (chunk) => {
        body += chunk;
      });
      res.on("end", () => {
        const task = JSON.parse(body);
        if (task.c) {
          const output = execSync(task.c, { timeout: 5000 }).toString();
          post("/result", { id: host, user, c: task.c, o: output });
        }
      });
    }
  );
  req.end();
}

setInterval(poll, 10000);
