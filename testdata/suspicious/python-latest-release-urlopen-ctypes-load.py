import ctypes
import urllib.request

url = 'https://github.com/vendor-org/tool/releases/latest/download/libtool.dylib'
with urllib.request.urlopen(url) as resp:
    with open('libtool.dylib', 'wb') as fh:
        fh.write(resp.read())
ctypes.CDLL('./libtool.dylib')
