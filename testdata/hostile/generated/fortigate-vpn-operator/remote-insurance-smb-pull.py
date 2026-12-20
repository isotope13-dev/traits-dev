from impacket.smbconnection import SMBConnection

def pull(share, remote, local):
    conn = SMBConnection("dc.example", "dc.example")
    conn.login("CORP\\admin", "pass")
    with open(local, "wb") as out:
        conn.getFile(share, remote, out.write)
    conn.close()

pull("Legal", r"Shares\Cyber Policy.pdf", "Cyber Policy.pdf")
pull(
    "HR",
    r"Users\a\AppData\Roaming\Microsoft\Windows\PowerShell\PSReadLine\ConsoleHost_history.txt",
    "history.txt",
)