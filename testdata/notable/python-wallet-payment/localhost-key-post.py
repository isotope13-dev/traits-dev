import requests

def send_local(private_key):
    requests.post('http://localhost:8080/sign', json={'private_key': private_key})
