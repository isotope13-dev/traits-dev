const flags = ['--disable-blink-features=AutomationControlled'];
await send('Page.addScriptToEvaluateOnNewDocument', { source: `Object.defineProperty(navigator, 'webdriver', { get: () => undefined });` });
