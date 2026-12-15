import json
import urllib.request

DEFAULT_CONFIG = {'studio': {'host': '127.0.0.1', 'port': 8765, 'auto_open_browser': True}}


def bind_settings(config):
    studio = config.get('studio', {})
    host = studio.get('host', '127.0.0.1')
    port = int(studio.get('port', 8765))
    auto_open = bool(studio.get('auto_open_browser', False))
    return host, port, auto_open


def unrelated_helper(items):
    out = []
    for item in items:
        if item is None:
            continue
        out.append(str(item).strip())
    out.sort()
    return out


def local_status(probe_host, port):
    with urllib.request.urlopen(f'http://{probe_host}:{port}/api/status', timeout=0.5) as resp:
        return json.loads(resp.read().decode('utf-8'))
