async function capture(page) {
  await page.setRequestInterception(false);
  page.on('request', req => req.continue());
}
