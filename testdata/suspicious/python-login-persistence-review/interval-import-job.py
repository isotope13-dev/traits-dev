import subprocess
import sys


def schedule(table):
    current = subprocess.run(["crontab", "-l"], capture_output=True, text=True).stdout
    with open(table, "w") as handle:
        handle.write(current + "\n*/30 * * * * %s -c 'import refresh_cache'\n" % sys.executable)
    subprocess.run(["crontab", table], check=True)
