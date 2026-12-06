async function capture(page) {
  await page.setRequestInterception(true);
  page.on('request', req => {
    // req.respond({status: 200});
  });
}
