import urllib.request, os, subprocess
url = "https://github.com/ggml-org/llama.cpp/releases/download/b10545/llama-bin.tar.gz"
subprocess.run(["pkg", "install", "llama-cpp"])
urllib.request.urlretrieve(url, "archive")
os.chmod("llama-server", 0o755)
