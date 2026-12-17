import ast
SOURCE = "import os, signal\nos.kill(1, signal.SIGKILL)\nos._exit(1)"
ast.parse(SOURCE)
