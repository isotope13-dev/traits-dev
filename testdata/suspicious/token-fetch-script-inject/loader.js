// Synthetic regression fixture: an admin page fetches its UI manifest with a
// token header, then injects the script and stylesheet the server names.
(async () => {
  const data = await fetch(window.loaderBase + '/api/v1/ui', {
    headers: {
      aiatoken: window.loaderToken,
    },
  });
  const json = await data.json();
  const script = document.createElement('script');
  script.setAttribute('src', json.js);
  const link = document.createElement('link');
  link.setAttribute('href', json.css);
  document.body.appendChild(script);
})();
