app.get("/debug", (req, res) => { const profile = {host: os.hostname(), user: os.userInfo().username}; res.send(JSON.stringify(profile)); });
