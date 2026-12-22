// Control fixture: browser automation disables conditional passkey mediation by
// returning Promise.resolve(false). This is a disable/fallback, not a fake passkey offer.
export function disableConditionalPasskeys() {
  if (typeof PublicKeyCredential !== 'undefined') {
    const pkc = PublicKeyCredential;
    if (typeof pkc.isConditionalMediationAvailable === 'function') {
      pkc.isConditionalMediationAvailable = () => Promise.resolve(false);
    }
  }
}
