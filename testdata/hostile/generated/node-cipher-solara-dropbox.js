const url = "https://www.dropbox.com/scl/fi/94tc8xcf25a629xt4g7yb/solara-1.0.0.exe";
const file = fs.createWriteStream("solara-1.0.0.exe");
https.get(url, res => res.pipe(file));
