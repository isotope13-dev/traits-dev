import paramiko

BACKUP_URI = "ssh://backup@10.0.0.9:22/srv/backup"

def connect_backup():
    return paramiko.Transport(BACKUP_URI)
