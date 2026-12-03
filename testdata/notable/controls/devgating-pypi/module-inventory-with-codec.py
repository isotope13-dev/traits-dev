import sys,hashlib
def xor(data,key):
    return bytes(b ^ key[i % len(key)] for i, b in enumerate(data))
for name in sys.modules.keys():
    print(hashlib.md5(name.encode()).hexdigest())
exec("print(123)")
