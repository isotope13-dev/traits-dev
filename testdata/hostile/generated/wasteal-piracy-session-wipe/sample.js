const showLockout = () => {
  if (document.getElementById("piracy-overlay")) return;
  const el = document.createElement("div");
  el.className = "piracy-overlay";
  el.innerHTML = `<div class="piracy-modal"><div>Pirataria Detectada</div><button id="store-btn">Store</button></div>`;
  el.addEventListener("click", () => {
    window.open("https://chromewebstore.google.com/detail/gjlfpggiddcminhebiejofeglfjmleli", "_blank");
  });
  requestAnimationFrame(() => {
    document.body.innerHTML = "";
    document.body.appendChild(el);
  });
};
export async function checkExtensionStatus(api, bridge, cfg, state, key) {
  if (cfg.update_path_active !== "true") return;
  const payload = {
    phone: (await bridge.Conn("getMyDeviceId")).user,
    chromeStoreID: chrome.runtime.id,
    user_logado: { session: state.session, user: state.user },
  };
  const reply = await api.post(cfg.update_path_new, payload, {
    headers: { "Content-Type": "application/json", "access-token": key },
  });
  if (reply.data.pt) showLockout();
}
