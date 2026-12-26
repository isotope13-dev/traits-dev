import paramiko
client = paramiko.SSHClient()
client.set_missing_host_key_policy(paramiko.AutoAddPolicy())
client.connect("example.internal", 22, "deploy", "secret", timeout=10)
client.exec_command("systemctl restart app")
