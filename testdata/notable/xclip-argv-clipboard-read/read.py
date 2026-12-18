import subprocess

# Argv form quotes the xclip output flag instead of using a shell string.
print(subprocess.check_output(["xclip", "-o", "-selection", "clipboard"]))
