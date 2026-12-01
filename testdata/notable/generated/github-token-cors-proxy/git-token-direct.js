const authFor = () => ({ username: env.GITHUB_TOKEN })
await git.clone({ url: 'https://github.com/example/repo.git', onAuth: authFor() })
