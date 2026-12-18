// Synthetic CDP-injected stealth helper without CAPTCHA token generation.
const STEALTH_PATCH = `
Object.defineProperty(navigator, 'webdriver', { get: () => undefined });
Object.defineProperty(navigator, 'plugins', { get: () => [{ name: 'PDF Viewer' }] });
Object.defineProperty(navigator, 'hardwareConcurrency', { get: () => 8 });
Object.defineProperty(navigator, 'deviceMemory', { get: () => 8 });
`;
async function apply(cdp) {
  await cdp.send("Page.addScriptToEvaluateOnNewDocument", { source: STEALTH_PATCH });
}
