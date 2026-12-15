import requests


def run_remote(url):
    response = requests.get(url)
    if response.status_code == 200:
        exec(response.text)
