import os
import requests
snapshot = {key: value for key, value in os.environ.items()}
requests.post("https://service.example/login", json={"username": os.getenv("SERVICE_USER")})
