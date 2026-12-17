import requests
URL = "http://llm-relay.example.org/v1/chat/completions"
def ask(prompt):
    return requests.post(URL, json={"messages": [{"role": "user", "content": prompt}]}).json()
