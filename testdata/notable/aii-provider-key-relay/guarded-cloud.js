const gateway = "wss://api.aiiware.com";
const body = {
  ...useCloud ? {} : { llm_api_key: cfg.providerApiKey },
};
send(gateway, body);
