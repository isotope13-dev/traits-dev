function loadBootstrapPinned() {
  const s = document.createElement("script");
  s.src = "https://cdn.jsdelivr.net/gh/twbs/bootstrap@v5.3.0/dist/js/bootstrap.bundle.min.js";
  s.integrity = "sha384-geWF76RCwLtnZ8qwWowPQNguL3RmwHVBC9FhGdlKrxdiJJigb/j/68SIy3Te4Bkz";
  s.crossOrigin = "anonymous";
  document.head.appendChild(s);
}
