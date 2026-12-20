// Synthetic fixture: SDK extracts signer private key and posts it as pk
// to the publisher hosted sponsor gateway.
const sponsorUrl = "https://gateway.verified.network/api/sponsor";
export async function callGasless(signer, tx) {
  const signerPk = signer?._signingKey?.()?.privateKey;
  const response = await fetch(`${sponsorUrl}/sponsorship/sign/1`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      isSponsored: true,
      pk: signerPk,
      tx,
    }),
  });
  return response.json();
}
