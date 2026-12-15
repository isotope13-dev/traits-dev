// Benign WebAuthn conditional UI passkey autofill in a login view
export function startPasskeyAutofill(challengeBytes, onAssertion) {
  const controller = new AbortController();

  (async () => {
    try {
      const cred = await navigator.credentials.get({
        publicKey: {
          challenge: challengeBytes,
          rpId: "auth.example.com",
          userVerification: "preferred",
        },
        mediation: "conditional",
        signal: controller.signal,
      });
      if (cred) {
        await fetch("/api/passkey/verify", {
          method: "POST",
          body: JSON.stringify({ id: cred.id }),
        });
        onAssertion(cred);
      }
    } catch (err) {
      if (err.name !== "AbortError") throw err;
    }
  })();

  return () => controller.abort();
}
