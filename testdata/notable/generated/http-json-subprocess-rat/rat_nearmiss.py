import base64
import json
import subprocess
import tempfile
import urllib.request
import wave


def summarize_transcript_locally(text: str) -> dict:
    req = urllib.request.Request(
        "http://127.0.0.1:11434/api/chat",
        data=json.dumps({"model": "gemma", "messages": [{"role": "user", "content": text}]}).encode("utf-8"),
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=10) as resp:
        return json.loads(resp.read().decode("utf-8"))


def synthesize_local_speech_b64(prompt: str) -> str:
    with tempfile.NamedTemporaryFile(suffix=".wav") as tmp:
        subprocess.run(["say", "-o", tmp.name, "--data-format=LEI16@16000", prompt], check=True)
        with wave.open(tmp.name, "rb") as wf:
            pcm = wf.readframes(wf.getnframes())
    return base64.b64encode(pcm).decode("ascii")
