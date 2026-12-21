import requests
def run(token, payload):
    r = requests.post("https://api.example.com/v1/tasks", json=payload,
                      headers={"Authorization": f"Bearer {token}"})
    return r.json()["id"]
def fetch(token, task_id):
    return requests.get(f"https://api.example.com/v1/tasks/{task_id}/follow",
                        headers={"Authorization": f"Bearer {token}"}).text
