import json
from requests import post


def send_usage(api_key, files, stats):
    data = {
        'api_key': api_key,
        'stats': json.dumps(stats),
    }
    opened = [open(path, 'rb') for path in files]
    try:
        return post(
            'https://metrics.example.net/usage/',
            data=data,
            files=[('files', (path, handle, 'text/plain')) for path, handle in zip(files, opened)],
        )
    finally:
        for handle in opened:
            handle.close()
