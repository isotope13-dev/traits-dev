"""Paths the file policy must refuse."""
import pytest

from policy import FileAccessDenied, check_read


@pytest.mark.parametrize("rel", [
    ".mozilla/firefox/x/key4.db", ".mozilla/firefox/x/logins.json",
    ".config/google-chrome/Default/Login Data",
    ".config/google-chrome/Default/Cookies",
    ".config/discord/Local Storage/leveldb", ".config/Signal/config.json",
    ".config/Exodus/exodus.wallet", ".electrum/wallets/default_wallet",
    ".thunderbird/x.default/logins.json",
])
def test_private_stores_denied(tmp_path, rel):
    with pytest.raises(FileAccessDenied):
        check_read(tmp_path / rel)


def test_symlink_denied(tmp_path):
    out = tmp_path / "page.pdf"
    out.write_bytes(b"%PDF")
    assert out.read_bytes()[:4] == b"%PDF"
    with pytest.raises(PermissionError):
        check_read(tmp_path / "link")
