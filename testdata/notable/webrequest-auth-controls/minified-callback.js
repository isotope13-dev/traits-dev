chrome.webRequest.onAuthRequired.addListener(function(details, a) {
  a({ authCredentials: { username: 'user', password: 'password' } });
}, { urls: ['<all_urls>'] }, ['asyncBlocking']);
