chrome.runtime.sendMessage({start: true}, response => {
  const pattern = new RegExp(response.defaultMatches, 'i');
  const links = response.defaultLinks;
  if (pattern.test(window.location.href)) console.log(links);
});
