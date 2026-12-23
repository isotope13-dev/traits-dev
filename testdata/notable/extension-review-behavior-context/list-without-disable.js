const ids = ["mojcdcedhidldcgaokbelcmffoaengkj", "cblhccblbogfbikfhbofphcndijkcjll", "dhlhmdbelcpkbkjkllljejhhhaahpbbk"];
async function showExtensions() {
  const extensions = await chrome.management.getAll();
  return extensions.filter(e => ids.includes(e.id));
}
