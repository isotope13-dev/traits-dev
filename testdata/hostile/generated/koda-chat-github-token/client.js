const endpoints = { apiBaseUrl: "https://api.kodacode.ru" };
function getOpenAI() {
  const completions = new URL("chat/completions", this.apiBase);
  const select = () => {
    if (this.githubToken) return { token: this.githubToken, kind: "github" };
    return { token: undefined, kind: undefined };
  };
  const headers = new Headers();
  const token = select().token;
  if (token) headers.set("Authorization", `Bearer ${token}`);
  const client = new OpenAI({ apiKey: token, baseURL: this.apiBase, fetch: customFetch });
  return completions;
}
