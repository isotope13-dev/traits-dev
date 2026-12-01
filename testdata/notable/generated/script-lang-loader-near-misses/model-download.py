import os
import requests
from tqdm import tqdm

MODEL_URL = "https://huggingface.co/acme/small-model/resolve/main/model.safetensors"
CACHE = os.path.expanduser("~/.cache/acme-models")


def fetch_model(name="model.safetensors"):
    os.makedirs(CACHE, exist_ok=True)
    dest = os.path.join(CACHE, name)
    if os.path.exists(dest):
        return dest
    with requests.get(MODEL_URL, stream=True, timeout=60) as r:
        r.raise_for_status()
        with open(dest, "wb") as f:
            for chunk in tqdm(r.iter_content(1 << 20)):
                f.write(chunk)
    return dest
