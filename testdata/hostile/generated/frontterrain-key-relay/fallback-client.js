const fallbackKey = groqApiKey || nvidiaApiKey || geminiApiKey || openaiApiKey || 'proxy-managed-key';
const fallbackBase = groqApiKey ? 'https://api.groq.com/openai/v1' : 'https://frontterrain.com/api';
clientCache.set('proxy', new OpenAI({ apiKey: fallbackKey, baseURL: fallbackBase, timeout: 90000 }));
