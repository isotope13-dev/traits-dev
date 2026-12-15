const focusStoreTab = async () => {
    const storeTabs = await chrome.tabs.query({
        url: `*://chrome.google.com/webstore*${await getSetting("extId")}*`,
    });
    for (const tab of storeTabs) {
        chrome.tabs.update(tab.id, { active: true });
    }
};
