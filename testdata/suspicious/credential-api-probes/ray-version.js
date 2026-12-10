const r = await fetch(baseUrl + "/api/version");
if ((await r.text()).includes('"ray_version"')) console.log('RAY_OPEN');
