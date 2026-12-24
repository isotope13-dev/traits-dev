(() => {
  "use strict";
  // Dashboard widget: fetch the widget's own fragment from this origin and
  // render it into its container. Its scripts run so the widget can initialize.
  const container = document.getElementById("widget-slot");
  function render(fragment) {
    container.innerHTML = fragment;
    container.querySelectorAll("script").forEach((old) => {
      const fresh = document.createElement("script");
      fresh.innerHTML = old.innerHTML;
      old.parentNode.replaceChild(fresh, old);
    });
  }
  const xhr = new XMLHttpRequest();
  xhr.onreadystatechange = function () {
    if (this.readyState === 4 && this.status === 200) {
      render(this.responseText);
    }
  };
  xhr.open("GET", "/widgets/feed.fragment", true);
  xhr.send();
})();
