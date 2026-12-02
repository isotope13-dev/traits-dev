// modules/license.js — behavioral reconstruction of Loopwave — Auto Refresh
// Tabs (dgjdakonnmdlgjkmicdmocbiaoihidjb, "Rodeo Games"), a cloudapi.stream
// campaign member published after Socket's Apr 2026 write-up. This is not
// recovered attacker source. The working utility wraps the campaign's
// licensing arm on the rotated operator host: a persisted crypto.randomUUID()
// deviceId POSTs to app.ukrplace.com/v1/licenses/validate on a 24-hour alarm,
// and the Web Store listing ties the extension to the campaign (publisher
// Rodeo Games, support@top.rodeo, privacy policy at
// cdn.cloudapi.stream/refresh_privacy.html).
const LICENSE_API_BASE = "https://app.ukrplace.com";
const REVALIDATE_EVERY_HOURS = 24;

async function getOrCreateDeviceId(license) {
  if (license.deviceId) return license.deviceId;
  license.deviceId = crypto.randomUUID();
  return license.deviceId;
}

export async function activateLicense(rawKey, getLicense, saveLicense) {
  const license = await getLicense();
  const deviceId = await getOrCreateDeviceId(license);

  const res = await fetch(`${LICENSE_API_BASE}/v1/licenses/validate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ key: rawKey, deviceId })
  });
  const data = await res.json();
  if (data.valid) {
    await saveLicense({ key: rawKey, plan: data.plan, deviceId });
  }
  return data.valid;
}

export function scheduleRevalidation() {
  chrome.alarms.create("license-revalidate", {
    periodInMinutes: REVALIDATE_EVERY_HOURS * 60
  });
}
