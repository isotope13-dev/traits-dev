const gh = process.env.GH_PATH ?? `gh`;
const getToken = () => run(gh, [`auth`,`token`]);
const request = (url) => {
  const headers = { authorization: `bearer ${getToken()}` };
  return fetch(new URL(url, serviceUrl), { headers });
};
