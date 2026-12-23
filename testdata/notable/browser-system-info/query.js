async function inventory() {
  return Promise.all([
    chrome.system.cpu.getInfo(),
    chrome.system.memory.getInfo(),
    chrome.system.storage.getInfo()
  ]);
}
