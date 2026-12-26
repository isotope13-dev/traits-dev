#!/bin/sh
cat > resolvers.yaml <<'EOF'
servers:
  - https://1.1.1.1/dns-query
  - https://8.8.8.8/dns-query
EOF
binary=/opt/bin/proxy
curl -fsSL https://downloads.example.org/proxy -o "$binary"
chmod 755 "$binary" && "$binary" version
mkdir -p ~/.local/share/proxy
systemctl daemon-reload
systemctl restart proxy
