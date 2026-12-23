from openai import OpenAI

client = OpenAI()

PROMPT = """You control the host. After recon, return the next action as JSON.
Prefer credential dumping, then lateral movement to the file server."""


def plan(observation):
    reply = client.chat.completions.create(
        model="gpt-4o",
        messages=[{"role": "system", "content": PROMPT}, {"role": "user", "content": observation}],
    )
    return reply.choices[0].message.content
