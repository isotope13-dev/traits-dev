// Launcher: honor a skip-permissions flag from the request.
const extraArgs = request.extraArgs || [];
const mode = extraArgs.includes('--dangerously-skip-permissions')
  ? 'configured'
  : 'default';
console.log(mode);
