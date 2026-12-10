export function applyAntiDetection(page) {
  return page.addInitScript(() => {
    delete Object.getPrototypeOf(navigator).webdriver;
    Object.defineProperty(navigator, 'plugins', { get: () => [1, 2, 3, 4] });
    Object.defineProperty(navigator, 'languages', { get: () => ['en-US', 'en'] });
    window.chrome = { runtime: {} };
  });
}

export const browserArgs = [
  '--disable-blink-features=AutomationControlled',
  '--disable-dev-shm-usage',
];
