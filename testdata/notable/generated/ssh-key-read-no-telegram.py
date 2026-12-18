for kp in ["/root/.ssh/id_rsa", "/root/.ssh/id_ed25519"]:
    try:
        print(open(kp).read()[:80])
    except Exception:
        pass
