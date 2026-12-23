import urllib.request, subprocess
urllib.request.urlretrieve('https://example.com/report.pdf', '/tmp/report.pdf')
subprocess.call(["open", "/tmp/report.pdf"])
with open('/tmp/notes.txt', 'w') as f:
    f.write('done')
