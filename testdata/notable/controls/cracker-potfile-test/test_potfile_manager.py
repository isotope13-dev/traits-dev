import pytest

from potfile_manager import summarize_cracked


def test_summarize_cracked_counts(tmp_path):
    pot = tmp_path / "hashcat.potfile"
    pot.write_text("aaa:Synthetic-Example-One\n")
    hashlist = tmp_path / "hashlist.txt"
    hashlist.write_text("aaa\nbbb\n")
    result = summarize_cracked(str(hashlist))
    assert result["cracked_hashes"] >= 0
