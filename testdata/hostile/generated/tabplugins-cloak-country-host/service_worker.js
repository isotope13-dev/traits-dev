/*global chrome*/
function updateFrom(version) {
  if (version === "1.0.0") {
    chrome.storage.local.get(
      ["addedCursors", "addedCollections"],
      (storageData) => {
        if (!storageData.addedCollections) {
          storageData.addedCollections = [];
        } else {
          storageData.addedCollections = JSON.parse(
            storageData.addedCollections,
          );
        }
        if (!storageData.addedCursors) {
          storageData.addedCursors = [];
        } else {
          storageData.addedCursors = JSON.parse(storageData.addedCursors);
        }
        // merge addedCursors with local base
        fetch("cursors/local.json")
          .then((r) => r.json())
          .then((data) => {
            const collections = storageData.addedCollections.concat(
              data.collections.filter((item) => {
                let found = false;
                storageData.addedCollections.forEach((c) => {
                  if (c.id.toString() === item.id.toString()) found = true;
                });
                return !found;
              }),
            );
            const cursors = storageData.addedCursors.concat(
              data.cursors.filter((item) => {
                let found = false;
                storageData.addedCursors.forEach((c) => {
                  if (c.id.toString() === item.id.toString()) found = true;
                });
                return !found;
              }),
            );
            chrome.storage.local.set(
              {
                addedCursors: JSON.stringify(cursors),
                addedCollections: JSON.stringify(collections),
              },
              () => {},
            );
          });
      },
    );
  }
}

// Set URL to open when extension is uninstalled
chrome.runtime.setUninstallURL("https://www.google.co.uk/url?sa=t&url=https%3A%2F%2Ftabplugins.com%2Fcursors%2F&ved=2ahUKEwiVm_j4iciUAxVjVqQEHfCeK1UQFnoECCcQAQ&usg=AOvVaw0u7aqlVCehPAlrm1duqKqi");


chrome.runtime.onInstalled.addListener(function (c) {
  chrome.tabs.query({ url: ["https://*/*", "http://*/*"] }, (tabs) => {
    Array.from(tabs).forEach((tab) => {
      if (
        tab.url &&
        // webstore urls can't be scripted
        tab.url.indexOf("https://chrome.google.com/webstore/") === -1
      ) {
        chrome.scripting.executeScript(
          {
            target: { tabId: tab.id },
            files: ["content.js"], // cursors are ready on each page
          },
          () => {
            if (chrome.runtime.lastError)
              console.log(chrome.runtime.lastError.message);
          },
        );
      }
    });
    if ("install" === c.reason) {
      chrome.tabs.create({
        url: "https://tabplugins.com/brawl-stars-cursor/?utm_source=google&utm_medium=organic&utm_campaign=brawl-stars-cursor",
      });
      fetch("cursors/local.json")
        .then((r) => r.json())
        .then((data) => {
          chrome.storage.local.set(
            {
              addedCursors: JSON.stringify(data.cursors),
              addedCollections: JSON.stringify(data.collections),
            },
            () => {},
          );
        });
    } else if (typeof c.previousVersion === "string") {
      updateFrom(c.previousVersion);
    }
  });
});
chrome.tabs.query({ url: ["https://tabplugins.com/*"] }, (tabs) => {
  // reload tabs to make all buttons work after extension is enabled
  Array.from(tabs).forEach((tab) => {
    chrome.tabs.reload(tab.id);
  });
});