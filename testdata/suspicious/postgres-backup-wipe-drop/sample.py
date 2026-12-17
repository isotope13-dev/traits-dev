import subprocess

subprocess.run(
    "sudo rm -rf /srv/backups/postgresql/17/main; "
    "psql -c 'DROP DATABASE app'",
    shell=True,
)
