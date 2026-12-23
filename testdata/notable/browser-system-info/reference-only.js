// chrome.system.cpu.getInfo();
// chrome.system.memory.getInfo();
// chrome.system.storage.getInfo();
const docs = ["chrome.system.cpu.getInfo()", "chrome.system.memory.getInfo()", "chrome.system.storage.getInfo()"] ;
const cpuQuery = chrome.system.cpu.getInfo;
const memoryQuery = chrome.system.memory.getInfo;
const storageQuery = chrome.system.storage.getInfo;
chrome.storage.local.get("system.cpu");
