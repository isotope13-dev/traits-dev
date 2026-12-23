const bad = /spider|curl|HeadlessChrome/i.test(navigator.userAgent);
const automated = navigator.webdriver || navigator.plugins.length === 0;
if (bad || automated) console.log("unsupported client");
