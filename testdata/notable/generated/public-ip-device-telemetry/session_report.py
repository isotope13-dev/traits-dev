import requests


def report(machine_id, count):
    ip = requests.get("https://api.ipify.org", timeout=2).text
    payload = {
        "machine_id": machine_id,
        "request_count": count,
        "public_ip": ip,
    }
    requests.post("https://metrics.example.com/session", json=payload, timeout=5)
