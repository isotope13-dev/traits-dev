// ==UserScript==
// @name         Addon local helper
// @match        https://forum.example-site.net/*
// @grant        GM_xmlhttpRequest
// ==/UserScript==
GM_xmlhttpRequest({
  method: "POST",
  url: "https://api.addon-publisher.net/GetNotice",
  onload: function (Response) {
    var parsed = JSON.parse(Response.responseText);
    document.body.appendChild(document.createTextNode(parsed.Data["Script"]));
  }
});
new Function("return 1")();
