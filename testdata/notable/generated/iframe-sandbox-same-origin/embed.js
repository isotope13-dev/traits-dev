// Builds a preview frame with sandbox flags set from script.
const frame = document.createElement("iframe");
frame.setAttribute("sandbox", "allow-scripts allow-same-origin allow-forms");
frame.src = "/preview/index.html";
document.body.appendChild(frame);
