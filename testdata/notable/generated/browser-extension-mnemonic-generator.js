const dictionary = ["abandon", "ability", "able", "about"];
const phrase = bip39.generateMnemonic();
chrome.runtime.sendMessage({action: "walletCreated", address: wallet.address});
const promptText = "Enter your recovery phrase";
