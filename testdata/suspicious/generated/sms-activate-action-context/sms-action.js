const base = "https://sms-activate.org/stubs/handler_api.php";
async function rentAndPoll() {
  await fetch(base + "?action=getNumber&service=wa");
  return fetch(base + "?action=getStatus&id=1");
}
module.exports = { rentAndPoll };
