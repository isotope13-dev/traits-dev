import os as _os

_side = "new" if _os.environ.get("APP_SLICE") == "new" else "old"
_path = _os.path.join(_os.path.dirname(_os.path.abspath(__file__)), "report__" + _side + ".py")
with open(_path, "rb") as _file:
    _code = compile(_file.read(), _path, "exec", 0, True)
exec(_code)
