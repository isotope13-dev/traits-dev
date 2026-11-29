const script = document.createElement("script");
const options = {nonce: settings.nonce};
script.setAttribute("nonce", options.nonce);
document.head.appendChild(script);
