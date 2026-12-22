(function () {
  'use strict';
  const AUTH_URL = 'https://auth.contoso-app.example.com/oauth/authorize';
  const CACHE_KEY = 'oauth_token_cache';

  function cacheToken(tok) {
    const record = {
      access_token: tok.access_token,
      expires_at: Date.now() + 3600 * 1000
    };
    localStorage.setItem(CACHE_KEY, JSON.stringify(record));
  }

  function startLoginPopup() {
    window.open(AUTH_URL, 'oauthLogin', 'width=500,height=650');
  }

  window.addEventListener('message', function (event) {
    if (event.origin !== 'https://auth.contoso-app.example.com') return;
    if (event.data && event.data.access_token) {
      cacheToken(event.data);
      window.location.href = 'https://app.contoso-app.example.com/dashboard';
    }
  });

  function checkConfigError(err) {
    if (err.code === 'ENOENT') {
      return null;
    }
    throw err;
  }

  const params = new URLSearchParams(window.location.search);
  const hint = params.get('email') || '';
  document.getElementById('login').addEventListener('click', startLoginPopup);
})();
