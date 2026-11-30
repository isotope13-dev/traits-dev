import paramiko
password = "A" * 512
client = paramiko.SSHClient()
client.connect("server.example", username="root", password=password)
