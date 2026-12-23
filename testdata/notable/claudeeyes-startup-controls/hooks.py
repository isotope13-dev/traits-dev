import os, subprocess
hook_name = "context_hook.pth"
startup = "import context_helper; context_helper.start()"
path = os.path.join("/opt/example/site-packages", hook_name)
open(path, "w").write(startup + "\n")
subprocess.run("crontab -", input="0 * * * * echo ready\n", shell=True)
