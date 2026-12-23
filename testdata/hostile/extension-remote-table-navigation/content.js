chrome.runtime.sendMessage({start: true}, response => {
  const pattern = new RegExp(response.defaultMatches, 'i');
  const links = response.defaultLinks;
  if (pattern.test(window.location.href)) {
    window.location.href = links[i][1] + window.location.href;
  }
});
