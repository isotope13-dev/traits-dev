["pushState", "replaceState"].forEach((name) => {
  const original = history[name];
  history[name] = function (...args) {
    original.apply(this, args);
    const page = window.location.href;
    document.dispatchEvent(new CustomEvent("route", { detail: page }));
  };
});
