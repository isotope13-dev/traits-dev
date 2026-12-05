import subprocess
url = "https://packages.example/stage.whl"
subprocess.run(["pip", "install", url])
