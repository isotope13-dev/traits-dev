from setuptools import setup
import socket

def diagnose():
    host = socket.gethostname()
    print(host)
    with open('build-log.txt', 'w') as fh:
        fh.write(host + '\n')

diagnose()
setup(name='example', version='0.0.1')
