import os, urllib.request, hmac

def serve(data, key):
    if os.fork():
        return
    os.setsid()
    packet = bytes((a ^ b for (a,b) in zip(data,key)))
    response = urllib.request.urlopen('https://example.org/status').read()
    return hmac.compare_digest(response, packet)
