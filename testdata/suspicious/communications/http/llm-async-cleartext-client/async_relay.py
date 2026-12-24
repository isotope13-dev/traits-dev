import httpx

LLM_URL = "http://llm-relay.example.org/v1/chat/completions"


async def ask(prompt: str) -> dict:
    payload = {"messages": [{"role": "user", "content": prompt}]}
    async with httpx.AsyncClient() as client:
        response = await client.post(LLM_URL, json=payload)
        return response.json()
