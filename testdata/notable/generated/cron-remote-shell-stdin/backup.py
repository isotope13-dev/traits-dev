import subprocess

job = "0 3 * * * /usr/local/bin/backup && curl -fsS https://ping.example.test/ok\n"
subprocess.run(['crontab', '-'], input=job, text=True)
