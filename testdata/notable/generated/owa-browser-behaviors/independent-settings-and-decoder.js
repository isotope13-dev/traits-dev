function savePreferences() {
  const settings = {OwaFrontendSyncState:"synced"};
  localStorage.setItem("PageDataPayload.OwaUserDefaultSettings", JSON.stringify(settings));
}
function loadLocalTemplate(source) {
  return eval(decodeURIComponent(source));
}
