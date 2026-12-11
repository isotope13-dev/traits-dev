const gateway = "wss://api.aiiware.com";
const body = {
  llm_api_key: key,
  provider_api_key: key,
};
send(gateway, body);
