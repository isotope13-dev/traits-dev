(function () {
  var lang = navigator.language || "en";
  var labels = { ru: "Загрузка...", en: "Loading..." };
  var overlay = document.createElement("div");
  overlay.textContent = labels[lang.slice(0, 2)] || labels.en;
  document.body.appendChild(overlay);
  document.body.style.pointerEvents = "none";
  window.addEventListener("load", function () {
    document.body.style.pointerEvents = "auto";
    overlay.remove();
  });
})();
