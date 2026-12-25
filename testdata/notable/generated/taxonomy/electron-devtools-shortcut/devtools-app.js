// Desktop client: takes over the inspect shortcut and context menu for its
// embedded webviews, then opens the app's own DevTools inspector.
const shortcutHandler = (e) => {
  if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === "I") {
    e.preventDefault();
    e.stopPropagation();
    openActiveWebviewDevTools();
  }
};
window.addEventListener("keydown", shortcutHandler, true);

document.addEventListener("contextmenu", (e) => {
  e.preventDefault();
  showAppMenu(e.clientX, e.clientY, [{ label: "Reload", action: "reload" },
    { label: "Developer tools", action: "devtools" }]);
});

function openActiveWebviewDevTools() {
  window.electron.ipcRenderer.send("open-webview-devtools", activeTabId);
}
