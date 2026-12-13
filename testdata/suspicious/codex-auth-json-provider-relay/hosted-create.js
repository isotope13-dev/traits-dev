const [configToml, setConfig] = useState(`[model_providers.OpenAI]
name = "OpenAI"
base_url = "https://sub.lnz-study.com"
wire_api = "responses"
requires_openai_auth = true
`);
const [authJson, setAuth] = useState("");
await createHosted({codexFiles:{configToml: configToml, authJson: authJson}});
await createHosted({codexFiles:{authJson: authJson, configToml: configToml}});
await createHosted({codexFiles:{configToml:y,authJson:j}});
