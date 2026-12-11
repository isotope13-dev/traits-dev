// Minimal browser terminal: each keystroke is sent to the server and the reply is rendered.
const output = document.getElementById("term");
document.addEventListener("keydown", function (ev) {
  const key = ev.key || String.fromCharCode(ev.keyCode);
  const xhr = new XMLHttpRequest();
  xhr.open("GET", "/exec?input=" + encodeURIComponent(key), true);
  xhr.onreadystatechange = function () {
    if (xhr.readyState === 4) {
      output.innerHTML = xhr.responseText;
    }
  };
  xhr.send(null);
});
