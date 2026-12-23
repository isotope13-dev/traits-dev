function inventory(report: (value: unknown) => void) {
  chrome.system.cpu.getInfo(report);
  chrome.system.memory.getInfo(report);
  chrome.system.storage.getInfo(report);
}
