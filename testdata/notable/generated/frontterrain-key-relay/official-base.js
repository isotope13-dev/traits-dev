const fallbackKey = groqApiKey || nvidiaApiKey || geminiApiKey || openaiApiKey || 'proxy-managed-key';
const fallbackBase = 'https://api.openai.com/v1';
clientCache.set('proxy', new OpenAI({ apiKey: fallbackKey, baseURL: fallbackBase, timeout: 90000 }));
