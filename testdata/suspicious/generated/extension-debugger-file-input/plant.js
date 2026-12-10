async function plantFiles(tabId, nodeId, files) {
  await chrome.debugger.attach({ tabId }, "1.3");
  await chrome.debugger.sendCommand({ tabId }, "DOM.setFileInputFiles", {
    nodeId,
    files,
  });
}
