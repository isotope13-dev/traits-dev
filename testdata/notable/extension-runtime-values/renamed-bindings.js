document.addEventListener('input', function(signal) {
  var copied = signal.target.value;
  browser.runtime.sendMessage({captured: copied});
}, true);
function direct(signal) { api.runtime.sendMessage({entry: signal.target.value}); }
