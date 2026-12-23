import requests

def run(url, sid):
    data = {"PHP_SESSION_UPLOAD_PROGRESS": "1", "PHPSESSID": sid}
    requests.post(url, data=data, files={"f": ("report.txt", b"Z")})
