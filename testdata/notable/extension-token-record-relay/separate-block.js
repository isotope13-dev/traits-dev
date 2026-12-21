function prepare(code) { const data = {}; data.verification_code = code; }
function status() { browser.runtime.sendMessage({answers: data}); }
