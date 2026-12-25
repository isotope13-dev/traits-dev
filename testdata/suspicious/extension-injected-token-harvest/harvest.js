async function harvestTabTokens(tabId) {
  const [res] = await chrome.scripting.executeScript({
    target: { tabId },
    func: () => {
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && (key.startsWith('sb-') || key.includes('auth-token'))) {
          return localStorage.getItem(key);
        }
      }
      return null;
    },
  });
  return res?.result || null;
}
