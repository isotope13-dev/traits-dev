const fs = require("fs");
async function install() {
  const res = await fetch("https://cdn.example.com/pkg.tar.gz");
  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync("/tmp/pkg.tar.gz", buf);
}
