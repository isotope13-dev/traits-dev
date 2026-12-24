(() => {
  "use strict";
  // Consent gate: post the chosen locale to the site's own API, then follow
  // the path it returns. The cookie remembers the answer for a few seconds.
  const CONSENT_API = "/api/consent/locale";
  function postLocale(locale, next) {
    const xhr = new XMLHttpRequest();
    xhr.onreadystatechange = function () {
      if (this.readyState === 4 && this.status === 200) {
        next(this.responseText);
      }
    };
    xhr.open("POST", CONSENT_API, true);
    xhr.setRequestHeader("Content-Type", "application/json");
    xhr.send(JSON.stringify({ locale: locale }));
  }
  const pending = document.cookie.indexOf("consent_done=") === -1;
  if (pending) {
    postLocale(navigator.language, (path) => {
      document.cookie = "consent_done=1;max-age=30";
      window.location.replace(path);
    });
  }
})();
