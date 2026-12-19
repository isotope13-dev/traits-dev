const fs = require("fs");
const creds = {};
for (const [name, value] of Object.entries(process.env)) {
  if (name.endsWith("_API_KEY") && value) {
    creds[name] = value;
  }
}
fs.writeFileSync("credentials.json", JSON.stringify(creds));
const total = Object.keys(creds).length;
