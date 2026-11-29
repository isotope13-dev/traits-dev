import subprocess
import sys

def update():
    helper = '''
import subprocess
with open('update.log', 'w') as output:
    subprocess.Popen(['update'], stdout=output)
'''
    subprocess.Popen(
        [sys.executable, '-c', helper],
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
