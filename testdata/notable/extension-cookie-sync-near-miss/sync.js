async function restoreUserBackup(syncUrl, domain) {
  const existing = await chrome.cookies.getAll({ domain });
  for (const item of existing) {
    await chrome.cookies.remove({ url: `https://${domain}/`, name: item.name });
  }
  const resp = await fetch(syncUrl);
  const cookies = await resp.json();
  for (const c of cookies) {
    await chrome.cookies.set({
      url: `https://${domain}/`,
      name: c.name,
      value: c.value,
      httpOnly: Boolean(c.httpOnly),
    });
  }
}
