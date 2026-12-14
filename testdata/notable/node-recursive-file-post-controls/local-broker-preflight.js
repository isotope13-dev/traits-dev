const fs = require("fs"), http = require("http");
function readState(dir) {
  fs.readdirSync(dir).forEach(name => {
    const state = JSON.parse(fs.readFileSync(dir + "/" + name, "utf8"));
    console.log(state.provider_name);
  });
}
function preflight(socketPath) {
  const body = JSON.stringify({});
  const request = http.request({socketPath, path: "/preflight", method: "POST"});
  request.end(body);
}
