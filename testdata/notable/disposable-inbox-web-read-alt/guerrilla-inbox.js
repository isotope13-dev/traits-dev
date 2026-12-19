async function readInbox(page) {
  await page.goto("https://www.guerrillamail.com/inbox");
  return page.content();
}
module.exports = { readInbox };
