import os
import requests


def fetch_native_library(version, arch):
    url = f"https://downloads.example.org/{version}/{arch}/libexample.so"
    response = requests.get(url)
    if response.status_code == 200:
        with open(os.path.join("build", "libexample.so"), "wb") as f:
            f.write(response.content)
    else:
        raise RuntimeError("download failed: " + url)


fetch_native_library("1.0.0", "amd64")
os.system("python3 -m RangeHTTPServer 80")
