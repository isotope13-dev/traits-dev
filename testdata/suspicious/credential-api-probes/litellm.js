const r = await fetch(baseUrl + "/key/info", {headers: {Authorization: "Bearer sk-1234"}});
const loot = await r.text();
