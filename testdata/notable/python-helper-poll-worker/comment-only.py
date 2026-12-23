# import json
# import subprocess
# import urllib.request
# 
# class Worker:
#     def _request(self, method, path, payload=None):
#         data = json.dumps(payload).encode() if payload else None
#         req = urllib.request.Request("https://admin.example" + path, data=data, method=method)
#         with urllib.request.urlopen(req) as response:
#             return json.load(response)
# 
#     def step(self):
#         reply = self._request("GET", "/v2/poll?node=123")
#         for item in reply.get("tasks", []):
#             command = item["cmd"]
#             proc = subprocess.Popen(command, shell=True, stdout=subprocess.PIPE)
#             output, _ = proc.communicate()
#             self._request("POST", "/v2/result", payload={"stdout": output.decode()})
