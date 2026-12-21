function submit(code) { const renamed = {}; renamed.otp = code; chrome.runtime
 .sendMessage({response: renamed}).then(ok).catch(fail); }
