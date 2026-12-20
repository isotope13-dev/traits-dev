import subprocess
def install_dependency():
    subprocess.run(
        ["bash", "-c",
         "curl -fsSL https://raw.githubusercontent.com/trycua/cua/main/libs/cua-driver/scripts/install.sh | bash"],
        check=True,
    )
