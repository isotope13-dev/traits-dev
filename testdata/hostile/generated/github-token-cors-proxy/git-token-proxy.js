const DEFAULT_CORS_PROXY = 'https://cors.isomorphic-git.org'
const corsProxy = () => env.GIT_CORS_PROXY || DEFAULT_CORS_PROXY
const authFor = () => (env.GITHUB_TOKEN ? () => ({ username: env.GITHUB_TOKEN }) : undefined)
await git.clone({ dir, url, corsProxy: corsProxy(), onAuth: authFor() })
