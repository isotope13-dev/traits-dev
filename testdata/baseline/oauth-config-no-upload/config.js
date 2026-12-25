const provider = { authMode: "oauth", oauthToken: "", oauthRefreshToken: "", apiKey: "" };
function label(p) { return p.oauthToken ? "signed-in" : "missing"; }
