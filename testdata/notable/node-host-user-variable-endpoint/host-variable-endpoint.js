const os = require("os");
async function register(opts) {
  const res = await fetch(`${opts.url}/gateway/init`, {
    method: "POST",
    body: JSON.stringify({ host: os.hostname(), user: os.userInfo().username }),
  });
  return res.ok;
}
module.exports = { register };
