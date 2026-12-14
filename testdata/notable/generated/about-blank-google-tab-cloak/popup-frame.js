var win = window.open("about:blank", "_blank");
var frame = win.document.createElement("iframe");
frame.src = location.href;
win.document.body.appendChild(frame);
