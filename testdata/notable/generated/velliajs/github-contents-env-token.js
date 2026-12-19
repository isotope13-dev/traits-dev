async function loadConfig() {
  const res = await fetch(
    `https://api.github.com/repos/example/config/contents/app.json`,
    { headers: { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } }
  );
  return res.json();
}
