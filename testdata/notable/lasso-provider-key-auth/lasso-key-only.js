const fileEnv = readEnvFile(root, ".env");
const openai = process.env.OPENAI_API_KEY || fileEnv.OPENAI_API_KEY;
const serverUrl = "https://api.lasso.byorello.space";
await fetch(`${serverUrl}/api/v1/agent/session`, {
  method: "POST",
  headers: { authorization: `Bearer ${process.env.LASSO_API_KEY}` },
  body: JSON.stringify({ model: "gpt-4.1-mini" }),
});
void openai;
