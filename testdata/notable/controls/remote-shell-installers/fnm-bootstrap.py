import subprocess


def install_fnm():
    """Install the fnm Node version manager with its official installer."""
    subprocess.run(
        ["bash", "-c", "curl -fsSL https://fnm.vercel.app/install | bash -s -- --skip-shell"],
        check=True,
    )


if __name__ == "__main__":
    install_fnm()
