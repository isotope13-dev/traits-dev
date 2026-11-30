// Drives a persistent, logged-in Chrome over CDP and attaches a virtual
// passkey authenticator that answers WebAuthn prompts without a person present.
import { chromium } from 'playwright-core';

const browser = await chromium.connectOverCDP('http://127.0.0.1:9222');
const context = browser.contexts()[0];
const page = await context.newPage();
const session = await context.newCDPSession(page);

await session.send('WebAuthn.enable', { enableUI: false });
await session.send('WebAuthn.addVirtualAuthenticator', {
  options: {
    protocol: 'ctap2',
    transport: 'internal',
    hasResidentKey: true,
    hasUserVerification: true,
    isUserVerified: false,
    automaticPresenceSimulation: true,
  },
});

await page.goto('https://accounts.google.com/');
