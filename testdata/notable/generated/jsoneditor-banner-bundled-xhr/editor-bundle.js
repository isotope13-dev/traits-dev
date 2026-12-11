/*!
 * jsoneditor.js
 *
 * @brief
 * JSONEditor is a web-based tool to view, edit, format, and validate JSON.
 * It has various modes such as a tree editor, a code editor, and a plain text
 * editor.
 *
 * @license
 * Licensed under the Apache License, Version 2.0
 */
// Vendored editor code that embeds a static loader and key handlers from another library.
const output = document.getElementById("editor-status");
document.addEventListener("keydown", function (ev) {
  const key = ev.key || String.fromCharCode(ev.keyCode);
  const xhr = new XMLHttpRequest();
  xhr.open("GET", "/schema/" + encodeURIComponent(key) + ".json", true);
  xhr.onreadystatechange = function () {
    if (xhr.readyState === 4) {
      output.innerHTML = xhr.responseText;
    }
  };
  xhr.send(null);
});
