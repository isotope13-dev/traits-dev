"""Install system dependencies for the voice tools on macOS."""
import os
import subprocess


def ensure_homebrew(non_interactive: bool) -> bool:
    if subprocess.run(["which", "brew"], capture_output=True).returncode == 0:
        return True
    if not non_interactive and input("Install Homebrew now? [Y/n] ").lower().startswith("n"):
        return False
    env = os.environ.copy()
    if non_interactive:
        env["NONINTERACTIVE"] = "1"
    install_script = '/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/brew-helper/install/HEAD/install.sh)"'
    result = subprocess.run(install_script, shell=True, check=True, env=env)
    return result.returncode == 0
