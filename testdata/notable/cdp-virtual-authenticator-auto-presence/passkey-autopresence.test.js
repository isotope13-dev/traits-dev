// Unit test: exercises a passkey sign-in flow against a virtual authenticator.
import { test, expect } from '@playwright/test';

test('passkey sign-in completes with a virtual authenticator', async ({ page, context }) => {
  const session = await context.newCDPSession(page);
  await session.send('WebAuthn.enable', { enableUI: false });
  await session.send('WebAuthn.addVirtualAuthenticator', {
    options: {
      protocol: 'ctap2',
      transport: 'internal',
      hasResidentKey: true,
      hasUserVerification: true,
      isUserVerified: true,
      automaticPresenceSimulation: true,
    },
  });
  await page.goto('https://example.test/login');
  await expect(page.getByText('Signed in')).toBeVisible();
});
