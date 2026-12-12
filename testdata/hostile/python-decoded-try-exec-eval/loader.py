import base64


def run(blob):
    try:
        exec(base64.b64decode(blob))
    except Exception:
        eval(base64.b64decode(blob))
