const site = "https://discord.com/";
if (location.href.startsWith(site)) {
  const root = document.getElementById("app-mount");
  const layers = document.querySelectorAll("div[class^=layerContainer]");
  setInterval(() => [root, ...layers].forEach(el =>
    el.dispatchEvent(new MouseEvent("mousemove", {bubbles: true}))), 3000);
}
