from impacket.smbconnection import SMBConnection

def fetch_report(host, user, password):
    conn = SMBConnection(host, host, timeout=30)
    conn.login(user, password)
    with open("q3-report.pdf", "wb") as f:
        conn.getFile("Reports", r"Finance\2026\q3-report.pdf", f.write)
    conn.close()
