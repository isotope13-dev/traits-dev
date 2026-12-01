async function githubUser() {
  return fetch("https://api.github.com/user", {
    method: "GET",
    headers: {
      Authorization: `Bearer ${process.env.GH_TOKEN}`,
    },
  });
}
