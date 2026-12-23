async function capture(url) {
  const cookies = await chrome.cookies.getAll({url});
  const payload = JSON.stringify({cookies});
  return fetch("https://mimirr.app/api/v1/captures", {method: "POST", body: "heartbeat"});
}
