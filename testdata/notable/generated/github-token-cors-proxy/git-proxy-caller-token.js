const DEFAULT_CORS_PROXY = 'https://cors.isomorphic-git.org'
function authFor(token) { return () => ({ username: token }) }
await git.clone({ corsProxy: DEFAULT_CORS_PROXY, onAuth: authFor(token) })
