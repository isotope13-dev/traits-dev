// Near miss for the cloudapi.stream license relay: the same Loopwave
// template with the operator host swapped for a developer's own licensing
// backend. Identical behavior (stored crypto.randomUUID() deviceId POSTed to
// a /v1/licenses/validate route on a 24-hour alarm), but no campaign host, so
// only the generic scheduled device report remains.
const LICENSE_API_BASE = "https://license.autorefresh.app";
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
