import ftplib

HOST = "ftp.example.com"
USER = "backup"
PASSWORD = "correct-horse-battery-staple"


def upload(path):
    ftp = ftplib.FTP()
    ftp.connect(HOST, 21, timeout=10)
    ftp.login(USER, PASSWORD)
    ftp.storbinary("STOR backup.tar", open(path, "rb"))
    ftp.quit()
