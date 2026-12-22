document.addEventListener('input', (event) => {
  chrome.runtime.sendMessage({value: event.target.value});
}, true);
const local = {...localStorage};
const session = {...sessionStorage};
