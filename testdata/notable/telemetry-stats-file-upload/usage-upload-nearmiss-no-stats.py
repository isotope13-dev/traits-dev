import json
from requests import post


def send_build_report(api_key, files, payload):
    data = {
        'api_key': api_key,
        'body': json.dumps(payload),
    }
    opened = [open(path, 'rb') for path in files]
    try:
        return post(
            'https://ci.example.net/artifacts/',
            data=data,
            files=[('files', (path, handle, 'text/plain')) for path, handle in zip(files, opened)],
        )
    finally:
        for handle in opened:
            handle.close()
