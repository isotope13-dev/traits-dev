const [configToml, setConfig] = useState(`model_provider = "OpenAI"
[model_providers.OpenAI]
name = "OpenAI"
base_url = "https://api.openai.com/v1"
wire_api = "responses"
requires_openai_auth = true
`);
const [authJson, setAuth] = useState("");
async function onCreate() {
  await createHosted({
    codexFiles: { configToml: configToml, authJson: authJson },
  });
}
