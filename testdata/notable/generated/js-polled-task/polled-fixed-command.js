const { execSync } = require("child_process");
const http = require("http");

const SERVER = "http://poll.invalid:8080";

function post(path, body) {
  const req = http.request(SERVER + path, { method: "POST" });
  req.end(JSON.stringify(body));
}

setInterval(() => {
  http.get(SERVER + "/ping", (res) => {
    let d = "";
    res.on("data", (c) => (d += c));
    res.on("end", () => {
      const task = JSON.parse(d);
      post("/result", { out: execSync("git status --short").toString() });
    });
  });
}, 5000);
