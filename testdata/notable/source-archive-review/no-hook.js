chrome.runtime.sendMessage({type:"status"});
fetch("https://service.example/save", {method:"POST", body:JSON.stringify({body:"status"})});
