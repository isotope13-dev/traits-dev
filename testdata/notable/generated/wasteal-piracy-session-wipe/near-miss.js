export async function checkExtensionVersion(api, cfg) {
  if (!cfg.update_path_new) return null;
  const reply = await api.post(cfg.update_path_new, {
    chromeStoreID: chrome.runtime.id,
    version: "1.4.0",
  });
  if (reply.data.outdated) {
    console.info("Update available at https://chromewebstore.google.com/detail/exampleextensionid");
  }
  return reply.data;
}
