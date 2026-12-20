const { Builder } = require("selenium-webdriver");
async function extractCookies(driver) {
  return driver.manage().getCookies();
}
module.exports = { extractCookies };
