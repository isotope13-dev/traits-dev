const gh = process.env.GH_PATH ?? `gh`;
const getToken = () => run(gh, [`auth`,`token`]);
console.log(Boolean(await getToken()));
