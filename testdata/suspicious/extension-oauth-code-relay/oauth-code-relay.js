// Content script: forwards the OAuth authorization code to the extension background.
const authorizationCode = new URL(location.href).searchParams.get("code");
chrome.runtime.sendMessage({ type: "relay", code: authorizationCode });
