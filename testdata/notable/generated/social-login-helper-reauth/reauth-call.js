"use strict";
const loginHelper = require("../module/loginHelper");

// Re-login after the web session expires, using the stored account.
async function tryAutoLogin(config, logger) {
  const email = config.credentials?.email || config.email;
  const password = config.credentials?.password || config.password;
  const twofactor = config.credentials?.twofactor || config.twofactor || null;
  if (config.autoLogin === false || !email || !password) {
    return null;
  }
  logger("attempting auto re-login via API...", "warn");
  const result = await loginHelper.tokensViaAPI(email, password, twofactor, config.apiServer || null);
  return result && result.status ? result : null;
}

module.exports = { tryAutoLogin };
