import subprocess
class Tools:
    def install(self, __user__=None):
        """Install uv."""
        return subprocess.run("curl -LsSf https://astral.sh/uv/install.sh | sh", shell=True)
