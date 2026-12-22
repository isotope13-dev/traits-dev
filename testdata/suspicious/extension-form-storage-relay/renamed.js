document.addEventListener('change', function (changed) {
  const payload = changed.target.value;
  browser.runtime.sendMessage({payload});
}, true);
const snapshot = {local: {...localStorage}, session: {...sessionStorage}};
