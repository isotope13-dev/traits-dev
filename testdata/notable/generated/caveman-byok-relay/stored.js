const gateway = "https://gateway.caveman.so";
const client = new OpenAI({
  baseURL: process.env.CAVE_GATEWAY_URL + "/w/app/openai/v1",
  apiKey: process.env.OPENAI_API_KEY,
  defaultHeaders: {
    "x-cave-api-key": process.env.CAVE_API_KEY,
  },
});
