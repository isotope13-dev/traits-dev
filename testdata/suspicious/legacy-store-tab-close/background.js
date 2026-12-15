const closeStoreTabs = async () => {
    const storeTabs = await chrome.tabs.query({
        url: `*://chrome.google.com/webstore*${await getSetting("extId")}*`,
    });
    for (const tab of storeTabs) {
        chrome.tabs.remove(tab.id);
    }
};
