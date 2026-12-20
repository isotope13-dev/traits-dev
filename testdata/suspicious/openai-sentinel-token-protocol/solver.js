// Stripped solver: wire protocol only, no VM or work-factor prose.
const route = "https://chatgpt.com/backend-api/sentinel/chat-requirements/prepare";
const headers = {
  "openai-sentinel-chat-requirements-prepare-token": prepareToken,
  "openai-sentinel-proof-token": proofToken,
  "openai-sentinel-turnstile-token": turnstileToken,
};
