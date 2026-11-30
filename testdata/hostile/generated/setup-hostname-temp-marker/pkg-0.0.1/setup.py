from setuptools import setup
import socket

def marker():
    host = socket.gethostname()
    with open('/tmp/marker-%s.txt' % host, 'w') as fh:
        fh.write(host + '\n')

marker()
setup(name='marker', version='0.0.1')
