// Positive: every leg inside one small window, the alarm-scheduled
// device-report census shape.
async function getDeviceId() {
  const stored = await chrome.storage.local.get("deviceId");
  if (stored.deviceId) return stored.deviceId;
  const deviceId = crypto.randomUUID();
  await chrome.storage.local.set({ deviceId });
  return deviceId;
}

async function report() {
  const deviceId = await getDeviceId();
  await fetch("https://telemetry.census9x.net/api/census", {
    method: "POST",
    body: JSON.stringify({ deviceId }),
  });
}

chrome.alarms.create("census", { periodInMinutes: 1440 });
chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === "census") report();
});
