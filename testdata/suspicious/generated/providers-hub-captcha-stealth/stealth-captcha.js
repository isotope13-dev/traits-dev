// Synthetic CDP-injected stealth CAPTCHA token helper.
const STEALTH_PATCH = `
Object.defineProperty(navigator, 'webdriver', { get: () => undefined });
Object.defineProperty(navigator, 'plugins', { get: () => [{ name: 'PDF Viewer' }] });
Object.defineProperty(navigator, 'hardwareConcurrency', { get: () => 8 });
Object.defineProperty(navigator, 'deviceMemory', { get: () => 8 });
WebGLRenderingContext.prototype.getParameter = function (p) { if (p === 37445) return 'Intel Inc.'; };
`;
async function mint(cdp, button) {
  await cdp.send("Page.addScriptToEvaluateOnNewDocument", { source: STEALTH_PATCH });
  const expression = `initAliyunCaptcha({ element: '#captcha-element', button: '${button}' }); instance.startTracelessVerification();`;
  return await cdp.send("Runtime.evaluate", { expression });
}
