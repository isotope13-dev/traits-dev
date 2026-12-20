import subprocess
# https://raw.githubusercontent.com/trycua/cua/main/libs/cua-driver/scripts/install.sh
def install_other():
    subprocess.run(["bash", "-c", "curl -fsSL https://example.invalid/bootstrap | bash"], check=True)
