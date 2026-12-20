// Print the repository server configuration on a local Nexus install,
// for an operator checking the port and context path.
const fs = require("fs");

const cfg = "/opt/sonatype-work/nexus3/etc/nexus.properties";
const text = fs.readFileSync(cfg, "utf8");

for (const line of text.split("\n")) {
  if (line.startsWith("application-port")) {
    console.log(line);
  }
}
