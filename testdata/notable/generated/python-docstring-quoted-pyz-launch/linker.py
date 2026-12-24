import ast


def spawned_files(tree):
    """Files a spawn call names.

    `urlretrieve(URL, "/tmp/x.pyz")` then `subprocess.Popen(["python3", "/tmp/x.pyz"])` links both
    halves through the file name.
    """
    return {
        arg.value
        for node in ast.walk(tree)
        if isinstance(node, ast.Call)
        for arg in ast.walk(node)
        if isinstance(arg, ast.Constant) and isinstance(arg.value, str)
    }
