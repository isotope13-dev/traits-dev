// Synthetic nearest miss: a seed-phrase form that posts JSON, with no geolocation.
export async function saveWallet(seedPhrase) {
  const body = { walletName: "main", seedPhrase: "[redacted in fixture]" };
  await fetch("https://wallet-backend.example.invalid/api/save", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  return seedPhrase.length;
}
