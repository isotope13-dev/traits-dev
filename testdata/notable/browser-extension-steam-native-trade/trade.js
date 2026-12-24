// Sends a trade offer through Steam itself from the signed-in page.
async function sendOffer(partner, token, assetIds, sessionid) {
  const tradeUrl = "https://steamcommunity.com/tradeoffer/new/?partner=" + partner + "&token=" + token;
  const form = new URLSearchParams({ sessionid, serverid: "1", partner: partner, json_tradeoffer: JSON.stringify({ newversion: true, version: 2, me: { assets: assetIds.map(id => ({ appid: 252490, contextid: "2", amount: 1, assetid: id })) }, them: { assets: [] } }) });
  const resp = await fetch("https://steamcommunity.com/tradeoffer/new/send", { method: "POST", headers: { Referer: tradeUrl }, body: form, credentials: "include" });
  const data = await resp.json();
  return { assetIds, tradeofferid: data.tradeofferid };
}
