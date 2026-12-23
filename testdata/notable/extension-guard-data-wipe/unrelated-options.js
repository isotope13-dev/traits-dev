async function lockdown() {
  const extensions = await browser.management.getAll();
  await browser.browsingData.remove({since: 0, origins: ["https://example.org"]},
    {history: true, indexedDB: true, cookies: true});
  for (const extension of extensions)
    await browser.management.uninstall(extension.id, {showConfirmDialog: false});
}
browser.management.onEnabled.addListener(lockdown);

const unrelated = {since: 0, originTypes: {unprotectedWeb: true}};
