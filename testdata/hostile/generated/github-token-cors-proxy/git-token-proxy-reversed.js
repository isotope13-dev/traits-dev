const proxy = 'https://git-proxy.example.test'
await git.push({
  onAuth: () => ({ username: process.env.GITHUB_TOKEN }),
  corsProxy: proxy,
})
