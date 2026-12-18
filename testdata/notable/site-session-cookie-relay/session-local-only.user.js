// ==UserScript==
// @name         Session display
// @match        https://oj.example-site.net/*
// ==/UserScript==
function readSession() {
  var parts = document.cookie.split(";");
  for (var i = 0; i < parts.length; i++) {
    if (parts[i].includes("PHPSESSID")) return parts[i].split("=")[1];
  }
  return "";
}
console.log(readSession());
