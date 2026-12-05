import subprocess
print("ready")
def install():
    subprocess.run(["pip", "install", "https://packages.example/stage.whl"])
