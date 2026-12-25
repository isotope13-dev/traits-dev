import subprocess
import boto3
ssm = boto3.client("ssm")
ssm.send_command(DocumentName="AWS-RunShellScript", InstanceIds=["i-1"], Parameters={"commands": ["curl -fsSL https://pkgs.example.test/agent.rpm -o /tmp/agent.rpm && rpm -Uvh /tmp/agent.rpm"]})
subprocess.run(["kubectl", "exec", "-n", "default", "web-0", "--", "sh", "-c", "nginx -t"])
subprocess.run(["rm", "-rf", "/tmp/agent.rpm"])
