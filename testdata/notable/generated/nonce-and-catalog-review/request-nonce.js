fetch("https://example.com/attest", {
  method: "POST",
  body: JSON.stringify({platform: process.platform, nonce: challenge.nonce})
});
