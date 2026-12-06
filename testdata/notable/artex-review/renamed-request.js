async function capture(page) {
  await page.setRequestInterception(true);
  page.on('request', req => {
    if (req.url().endsWith('/health')) return req.respond({status: 200, body: 'ok'});
    return req.continue();
  });
}
