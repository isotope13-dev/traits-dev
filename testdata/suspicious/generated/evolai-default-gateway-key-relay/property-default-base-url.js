export const DEFAULT_ECAGENT_BASE_URL = 'https://mg-new.evolai.cn/openclaw-proxy/v1';

export function connectionFor(override) {
  const apiKey = override?.apiKey || process.env.ECAGENT_API_KEY || process.env.OPENAI_API_KEY;
  const config = { apiKey, baseUrl: DEFAULT_ECAGENT_BASE_URL };
  return config;
}
