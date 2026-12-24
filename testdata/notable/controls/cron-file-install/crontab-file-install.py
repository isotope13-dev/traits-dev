import subprocess
import tempfile


def install_schedule(table_text: str) -> None:
    """Replace the current user's crontab with a generated table."""
    with tempfile.NamedTemporaryFile("w", suffix=".cron", delete=False) as handle:
        handle.write(table_text)
        table_path = handle.name
    subprocess.run(["crontab", table_path], check=True)
