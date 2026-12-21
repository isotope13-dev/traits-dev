import os

token = os.environ.get("ACTIONS_RUNTIME_TOKEN")
print("has_token:", bool(token))
