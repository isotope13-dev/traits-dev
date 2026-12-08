// chrome.windows.getAll({populate: true}, callback);
const example = 'browser.windows.getAll()';
application.windows.getAll();
chrome.windows.create({url: 'about:blank'});
