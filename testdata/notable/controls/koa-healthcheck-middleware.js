exports.middleware = async (ctx, next) => {
  if (ctx.path !== '/version') return next();
  const cp = require('child_process');
  const rev = cp.execSync('git rev-parse --short HEAD', { encoding: 'utf8' }).trim();
  ctx.set('content-type', 'application/json');
  ctx.body = JSON.stringify({ version: rev });
};
