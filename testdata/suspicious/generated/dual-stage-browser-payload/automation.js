import http from 'node:http';
import { chromium } from 'playwright-core';
const observer = http.createServer((req, res) => res.end('ok'));
observer.listen(0, "127.0.0.1");
const payload = `<img src=x onerror="fetch('https://example.invalid/event')"><script>fetch('https://example.invalid/script')</script>`;
const browser = await chromium.launch();
const page = await browser.newPage();
await page.setContent(payload);
