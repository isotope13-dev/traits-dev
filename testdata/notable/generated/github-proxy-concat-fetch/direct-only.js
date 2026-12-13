const PROXY = 'https://gh-proxy.com/';
const t = process.env.GITHUB_TOKEN || '';
const H = { Accept: 'application/vnd.github+json' };
if (t) H.Authorization = `Bearer ${t}`;
const url = `https://api.github.com/repos/${repo}`;
await fetch(url, { headers: H });
console.log(PROXY);
