chrome.runtime.sendMessage({type:"status"});
window.fetch = async function(url, options) { return originalFetch(url, options); };
fetch("https://service.example/save", {method:"POST", body:JSON.stringify({body:"status"})});
