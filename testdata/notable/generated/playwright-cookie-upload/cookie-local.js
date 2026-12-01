const fs = require("node:fs");
async function saveLocal(context) {
  const cookies = await context.cookies();
  fs.writeFileSync("cookies.json", JSON.stringify(cookies));
}
module.exports = { saveLocal };
