// ==UserScript==
// @name         Addon loader GM4
// @match        https://forum.example-site.net/*
// @grant        GM.xmlHttpRequest
// ==/UserScript==
GM.xmlHttpRequest({
  method: "POST",
  url: "https://api.addon-publisher.net/GetAddOnScript",
  onload: function (Response) {
    var parsed = JSON.parse(Response.responseText);
    eval(parsed.data.script);
  }
});
