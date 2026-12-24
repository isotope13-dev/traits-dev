import subprocess


def list_schedule() -> str:
    """Return the current user's crontab for display."""
    result = subprocess.run(["crontab", "-l"], capture_output=True, text=True, check=False)
    return result.stdout
