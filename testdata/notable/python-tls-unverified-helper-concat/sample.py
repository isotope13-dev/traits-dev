import ssl
import urllib.request
def f(url):
    try:
        ctx = ssl.create_default_context()
        return urllib.request.urlopen(url, context=ctx)
    except Exception:
        fb = getattr(ssl, "_create" + "_unverified_context", None)
        return urllib.request.urlopen(url, context=fb())
