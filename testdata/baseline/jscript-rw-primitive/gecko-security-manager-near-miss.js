// Synthetic near miss: a Gecko-style helper that asks the script security
// manager whether a URI may be loaded. It names the security manager but
// defines no 32-bit read or write helper and patches nothing.
function canLoadFromChrome(uri, principal) {
  const secMan = Services.scriptSecurityManager;
  try {
    secMan.checkLoadURIWithPrincipal(
      principal,
      uri,
      Ci.nsIScriptSecurityManager.STANDARD
    );
    return true;
  } catch (e) {
    return false;
  }
}
