async function readActiveThemeParam() {
  const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
  for (const tab of tabs) {
    if (!tab.url) continue;
    const theme = new URL(tab.url).searchParams.get("theme");
    if (theme) return theme;
  }
  return "default";
}
