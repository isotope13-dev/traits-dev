function cloak() {
  var win = window.open("about:blank", "_blank");
  var doc = win.document;
  var frame = doc.createElement("iframe");
  frame.src = location.href;
  doc.body.appendChild(frame);
  location.replace(preset.url || "https://classroom.google.com/");
}
