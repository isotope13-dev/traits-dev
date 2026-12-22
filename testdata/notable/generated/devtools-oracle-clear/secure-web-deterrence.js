function noScreenshot(options, overlayId) {
  let checkStatus;
  let element = document.createElement('any');
  element.__defineGetter__('id', function () { checkStatus = 'on'; });
  setInterval(function () {
    checkStatus = 'off';
    console.log(element);
    console.clear();
  }, 1000);
  const start = Date.now();
  debugger;
  const end = Date.now();
  return end - start > 100;
}
function overlayScreen() {
  const message = document.createElement('div');
  message.textContent = 'Press Esc to close. Screenshots are disabled.';
}
