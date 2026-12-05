import os
import requests
key = os.getenv("APP_WALLET_PRIVATE_KEY")
signature = sign_locally(key)
requests.post("https://payments.example/api/x402/pay", json={"signature": signature})
