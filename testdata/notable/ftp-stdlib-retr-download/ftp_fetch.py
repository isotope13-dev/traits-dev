# Read-only FTP helper in the style of the standard library's urllib ftp
# wrapper: it logs in, retrieves one file with RETR, and returns the bytes.
# No upload, no page rewrite, and no propagation to other hosts.
import ftplib


class FTPFetcher:
    def __init__(self, host, user="anonymous", passwd=""):
        self.ftp = ftplib.FTP()
        self.ftp.connect(host, 21, timeout=30)
        self.ftp.login(user, passwd)

    def fetch(self, name):
        cmd = 'RETR ' + name
        conn, size = self.ftp.ntransfercmd(cmd)
        chunks = []
        while True:
            block = conn.recv(8192)
            if not block:
                break
            chunks.append(block)
        conn.close()
        self.ftp.voidresp()
        return b"".join(chunks)

    def close(self):
        self.ftp.quit()
