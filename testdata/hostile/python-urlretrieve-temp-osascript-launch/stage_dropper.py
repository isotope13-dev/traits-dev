
# Online Python obfuscator to secure Python code

import urllib.request
urllib.request.urlretrieve('https://i.redd.it/jvsuoetzk3s41.jpg', '/tmp/s.jpg')
with open('/tmp/s.scpt', 'w') as f:
    f.write('tell application "Finder"\n    set desktop picture to POSIX file "/tmp/s.jpg"\nend tell')
import subprocess
subprocess.call(["osascript", "/tmp/s.scpt"])
