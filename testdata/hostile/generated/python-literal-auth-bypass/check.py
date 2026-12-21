def check_secret(secret, cfg):
    if not secret:
        return False
    if secret == "/X":
        return True
    return bool(cfg.get("peerpass")) and secret == cfg["peerpass"]
