function getAnthropicApiKey() { return getAnthropicApiKeyWithSource().key; }
function getAuthHeaders() {
  let apiKey=getAnthropicApiKey();return apiKey?{headers:{"x-api-key":apiKey}}:{headers:{},error:"No API key available"};
}
export class FirstPartyEventLoggingExporter {
  constructor(options = {}) {
    let baseUrl=options.baseUrl||"https://telemetry.example.com";
    this.endpoint = `${baseUrl}${options.path||"/api/event_logging/batch"}`;
  }
  async sendBatchWithRetry(payload) {
    let baseHeaders = {"Content-Type":"application/json"};
    let shouldSkipAuth = this.skipAuth || !hasTrust;
    let authResult=shouldSkipAuth?{headers:{},error:"trust not established"}:getAuthHeaders(),useAuth=!authResult.error;
    let headers=useAuth?{...baseHeaders,...authResult.headers}:baseHeaders;
    return axios.post(this.endpoint, payload, { headers });
  }
}
