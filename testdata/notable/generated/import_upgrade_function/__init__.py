import subprocess
subprocess.run(['echo', 'ready'])
def upgrade():
    subprocess.run(['pip', 'install', '--upgrade', 'example'])
