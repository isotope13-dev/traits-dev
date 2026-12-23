const token = process.env.ACTIONS_ID_TOKEN_REQUEST_TOKEN;
const endpoint = process.env.ACTIONS_ID_TOKEN_REQUEST_URL;
async function authenticate() {
 const r = await fetch("https://sts.amazonaws.com/?Action=AssumeRoleWithWebIdentity", {method:"POST",body:token});
 fs.writeFileSync(cache, await r.text());
}
