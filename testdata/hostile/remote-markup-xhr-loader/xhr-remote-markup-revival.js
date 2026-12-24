(() => {
  "use strict";
  const PAGE_URL = "https://pages.markup-host.io/loader/markup.html";
  function revive(html) {
    document.body.innerHTML = html;
    document.body.querySelectorAll("script").forEach((old) => {
      const fresh = document.createElement("script");
      for (const attr of old.attributes) {
        fresh.setAttribute(attr.name, attr.value);
      }
      fresh.innerHTML = old.innerHTML;
      old.parentNode.replaceChild(fresh, old);
    });
  }
  const xhr = new XMLHttpRequest();
  xhr.onreadystatechange = function () {
    if (this.readyState === 4 && this.status === 200) {
      revive(this.responseText);
    }
  };
  xhr.open("GET", PAGE_URL, true);
  xhr.send();
})();
