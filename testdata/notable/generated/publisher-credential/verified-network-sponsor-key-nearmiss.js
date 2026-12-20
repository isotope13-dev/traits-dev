// Synthetic near miss: sponsor route and pk field, but no private-key
// extraction from the signer in this file.
const sponsorUrl = "https://gateway.verified.network/api/sponsor";
export async function callGasless(pk, tx) {
  return fetch(`${sponsorUrl}/sponsorship/sign/1`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ isSponsored: true, pk, tx }),
  });
}
