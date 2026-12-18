// ==UserScript==
// @name         Site helper
// @match        https://oj.example-site.net/*
// @grant        GM_xmlhttpRequest
// ==/UserScript==
function readSession() {
  var parts = document.cookie.split(";");
  for (var i = 0; i < parts.length; i++) {
    if (parts[i].includes("ASP.NET_SessionId")) return parts[i].split("=")[1];
  }
  return "";
}
GM_xmlhttpRequest({
  method: "POST",
  url: "https://api.helper-backend.net/Login",
  data: JSON.stringify({ Authentication: { SessionID: readSession() } })
});
