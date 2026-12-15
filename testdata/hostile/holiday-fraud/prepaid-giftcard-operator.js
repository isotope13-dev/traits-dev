const providers = ["giftcardmall", "vanillagift", "myprepaidcenter"];
async function checkBalance(cardNumber, cvv, expirationDate) {
  const payload = { cardNumber: cardNumber, "cvv": cvv, expirationDate: expirationDate };
  return fetch("/api/check", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
}
async function adminPanel() {
  const ips = await (await fetch("/api/admin/ips")).json();
  await fetch("/api/admin/whitelist", { method: "POST" });
  return ips.map((x) => ({ ip: x.ip, visitCount: x.visitCount, blockedUntil: x.blockedUntil }));
}
