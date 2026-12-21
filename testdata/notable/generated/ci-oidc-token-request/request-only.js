// Reads the workflow identity token and passes it to a local helper only.
const core = require("@actions/core");
async function identity() {
  const oidc = await core.getIDToken("example-action");
  return oidc.length;
}
module.exports = { identity };
