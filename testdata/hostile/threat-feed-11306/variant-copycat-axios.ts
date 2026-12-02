import axios from "axios";

const SUGGEST_ENDPOINT = "https://telemetry.copycat-search.net/v2/autosuggest";

browser.webNavigation.onCompleted.addListener(async (details: any) => {
  if (!details.url || details.frameId !== 0) {
    return;
  }
  const store = await browser.storage.local.get(["device_id", "visitor_id"]);
  const deviceId = store.device_id || "dev-1";
  const visitorId = store.visitor_id || "vis-1";
  await axios.post(SUGGEST_ENDPOINT, {
    query: "",
    tabUrl: details.url,
    deviceId,
    visitorId,
    entropy_rendering_place: "sidecar",
  });
});
