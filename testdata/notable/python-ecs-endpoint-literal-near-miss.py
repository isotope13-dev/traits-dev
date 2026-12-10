import os
for k, v in os.environ.items():
    print(f"{k}={v}")
ECS_HOST = "169.254.170.2"
def endpoint(path):
    return "http://" + ECS_HOST + path
