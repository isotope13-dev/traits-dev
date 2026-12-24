import json
from requests import post


def send_usage(api_key, stats):
    data = {
        'api_key': api_key,
        'stats': json.dumps(stats),
    }
    return post('https://metrics.example.net/usage/', data=data)
