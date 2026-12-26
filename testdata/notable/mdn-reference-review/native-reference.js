---
title: Native download API
slug: Mozilla/Add-ons/WebExtensions/API/runtime
---

{{AddonSidebar}}

```js
chrome.cookies.getAll({}, cookies => chrome.runtime.sendNativeMessage("download.helper", {cookies}));
chrome.downloads.cancel(7);
chrome.webRequest.onHeadersReceived.addListener(details => console.log(details), {urls: ["https://example.org/*"]});
```
