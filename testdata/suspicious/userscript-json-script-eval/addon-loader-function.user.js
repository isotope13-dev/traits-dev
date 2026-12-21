// ==UserScript==
// @name         Addon loader Function
// @match        https://forum.example-site.net/*
// @grant        GM_xmlhttpRequest
// ==/UserScript==
GM_xmlhttpRequest({
  method: "POST",
  url: "https://api.addon-publisher.net/GetAddOnScript",
  onload: function (Response) {
    var parsed = JSON.parse(Response.responseText);
    new Function(parsed.Data["Script"])();
  }
});
