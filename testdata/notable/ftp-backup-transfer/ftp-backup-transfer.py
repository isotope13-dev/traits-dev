# Legitimate FTP backup: uses RETR and STOR with no iframe planting, so it
# must stay below the website-infector composite.
import ftplib


def backup(host, user, password):
    ftp = ftplib.FTP()
    ftp.connect(host, 21)
    ftp.login(user, password)
    data = []
    ftp.retrlines('RETR report.csv', data.append)
    ftp.storbinary('STOR report.bak', '\n'.join(data))
