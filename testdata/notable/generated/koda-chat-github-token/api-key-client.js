const endpoints = { apiBaseUrl: "https://api.kodacode.ru" };
function getOpenAI() {
  const completions = new URL("chat/completions", this.apiBase);
  const select = () => {
    if (this.apiKey) return { token: this.apiKey, kind: "apiKey" };
    return { token: undefined, kind: undefined };
  };
  const headers = new Headers();
  const token = select().token;
  if (token) headers.set("Authorization", `Bearer ${token}`);
  const client = new OpenAI({ apiKey: token, baseURL: this.apiBase, fetch: customFetch });
  return completions;
}
