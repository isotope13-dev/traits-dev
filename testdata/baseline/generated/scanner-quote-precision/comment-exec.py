import ast

def written_text(node):
    # exec("s.run('s.exe')" if sys.platform == "win32" else "pass")
    return isinstance(node, ast.Constant)
