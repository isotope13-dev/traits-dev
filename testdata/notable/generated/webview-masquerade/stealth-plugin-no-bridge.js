// Ordinary stealth plugin for browser automation: masks automation markers
// and spoofs the user agent. No embedded WebView bridge is concealed here.
Object.defineProperty(navigator, 'webdriver', { get: () => undefined });
Object.defineProperty(navigator, 'userAgent', {
  get: () => 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Chrome'
});
