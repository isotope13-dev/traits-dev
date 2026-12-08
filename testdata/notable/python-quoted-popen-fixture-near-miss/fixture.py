import subprocess, sys
# Quoted fixture code: deployed to a child interpreter only as data, so
# importing this module never relaunches anything.
child = (
    "import sys,subprocess; "
    f"p=subprocess.Popen([sys.executable,'-c','print(1)']);p.wait()"
)
