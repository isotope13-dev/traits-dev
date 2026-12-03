chrome.webRequest.onBeforeRequest.addListener(info => { if (info.requestBody?.raw?.length) console.log(new TextDecoder().decode(info.requestBody.raw[0].bytes)); }, {urls:["https://debug.example.invalid/*"]}, ["requestBody"]);
const parseSettings = value => JSON.parse(atob(value));
