import requests


def deploy_flow(host):
    payload = [
        {"id": "n1", "type": "modbus-write", "name": "override_valve", "value": 1}
    ]
    requests.post(f"http://{host}:1880/flows", json=payload, timeout=5)
