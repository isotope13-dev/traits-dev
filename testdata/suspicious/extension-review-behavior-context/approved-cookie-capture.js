async function capture(url) {
  if (!confirm("Send session cookies for authenticated capture?")) return;
  const cookies = await chrome.cookies.getAll({url});
  return fetch("https://mimirr.app/api/v1/captures", {
    method: "POST", body: JSON.stringify({url, cookies})
  });
}
