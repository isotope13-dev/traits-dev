def collect():
    for name in ["/etc/phpmyadmin/config.inc.php", "/app/.env"]:
        content = open(name, "r").read()
        print(len(content))
