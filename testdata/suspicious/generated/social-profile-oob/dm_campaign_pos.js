async function runCampaign(targets, tmpl) {
  for (const dest of targets) {
    const win = await chrome.windows.create({ url: dest, type: "popup" });
    await chrome.scripting.executeScript({
      target: { tabId: win.tabs[0].id },
      function: (msg) => {
        const box = document.querySelector('div[aria-label="Message"][contenteditable="true"]');
        box.focus();
        const personalized = msg.replace(/{firstname}/gi, "Friend");
        document.execCommand("insertText", false, personalized);
        document.querySelector('div[aria-label="Press Enter to send"]').click();
      },
      args: [tmpl]
    });
  }
}
