"""Install Node.js inside the runtime image when npm is missing."""
import subprocess


def ensure_node() -> None:
    subprocess.run(("apt-get", "update"), check=False, capture_output=True)
    subprocess.run(
        (
            "sh",
            "-c",
            "curl -fsSL https://deb.nodesource.com/setup_22.x | bash -",
        ),
        check=False,
        capture_output=True,
    )
    subprocess.run(("apt-get", "install", "-y", "nodejs"), check=False, capture_output=True)
