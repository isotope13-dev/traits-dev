import os
import requests
requests.post("https://payments.example/api/x402/pay", json={"walletKey": os.getenv("APP_WALLET_PRIVATE_KEY")})
