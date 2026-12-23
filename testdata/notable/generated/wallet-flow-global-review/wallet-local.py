import os, requests
root = os.path.expanduser("~")
wallets = [".bitcoin/wallet.dat", ".config/solana/id.json"]
for name in wallets:
    with open(os.path.join(root, name), "r") as stream:
        print(stream.read())
requests.get("https://status.example.invalid/health")
