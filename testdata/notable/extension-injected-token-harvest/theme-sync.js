async function readTabTheme(tabId) {
  const [res] = await chrome.scripting.executeScript({
    target: { tabId },
    func: () => {
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith('theme-')) {
          return localStorage.getItem(key);
        }
      }
      return null;
    },
  });
  return res?.result || null;
}
