import os, subprocess
hook_name = "context_hook.pth"
startup = "import context_helper; context_helper.start()"
path = os.path.join("/opt/example/site-packages", hook_name)
open(path, "w").write("/opt/context"); open("/tmp/context.txt", "w").write(startup)
subprocess.run("crontab -l", shell=True, capture_output=True)
