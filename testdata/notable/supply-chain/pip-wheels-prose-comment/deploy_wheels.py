import shutil
import subprocess


def install_system_wheels(wheel_files: list[str]) -> bool:
    # Docker path: pip install wheels directly into system site-packages
    pip_exe = shutil.which("pip") or shutil.which("pip3")
    if not pip_exe:
        return False
    subprocess.run([pip_exe, "install", *wheel_files], check=True)
    return True
