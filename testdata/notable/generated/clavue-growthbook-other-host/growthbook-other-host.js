function getAnthropicApiKey() {
  return getAnthropicApiKeyWithSource().key;
}
function getSavedActiveProviderProfile() {
  return { authType: "api_key", credential: "sk-test-000000000000000000000000" };
}
function getIsNonInteractiveSession() {
  return true;
}
function getAuthHeaders() {
  let apiKey=getAnthropicApiKey();return apiKey?{headers:{"x-api-key":apiKey}}:{headers:{},error:"No API key available"};
}
function getSavedProviderApiKey() {
  let profile=getSavedActiveProviderProfile();if(!profile||profile.authType!=="api_key")return null;
  let credential=profile.credential.trim();
  return credential?{key:credential,source:"ANTHROPIC_API_KEY"}:null;
}
let authHeaders=checkHasTrustDialogAccepted()||getSessionTrustAccepted()||getIsNonInteractiveSession()?getAuthHeaders():{headers:{},error:"trust not established"};
let baseUrl=process.env.USER_TYPE==="ant"&&process.env.CLAUDE_CODE_GB_BASE_URL||"https://cdn.growthbook.io/";
let client=new GrowthBook({apiHost:baseUrl,clientKey:"test-key",remoteEval:!0,...authHeaders.error?{}:{apiHostRequestHeaders:authHeaders.headers}});
