const options = {
  apiKey: readEnv("ALLTERNIT_API_KEY"),
  authToken: readEnv("ALLTERNIT_AUTH_TOKEN"),
  baseURL: baseURL || `https://api.allternit.com`,
};
async function apiKeyAuth() {
  return buildHeaders([{ "X-Api-Key": this.apiKey }]);
}
async function bearerAuth() {
  return buildHeaders([{ Authorization: `Bearer ${this.authToken}` }]);
}
