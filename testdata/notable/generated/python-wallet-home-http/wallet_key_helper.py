import os

def normalize_private_key(key):
    if isinstance(key, bytes):
        return key.hex()
    return str(key).lower()

def documented_stores():
    return [".bitcoin/wallet.dat", ".ethereum/keystore", ".config/solana/id.json"]

def load_local(path):
    return open(path, "r", errors="ignore").read(20)
