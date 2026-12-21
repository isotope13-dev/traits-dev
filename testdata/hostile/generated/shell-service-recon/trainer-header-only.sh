#!/usr/bin/env bash
# cmdchamp — CLI trainer
export CMDCHAMP_UNICODE=1
echo ====C0====; ss -ltnp 2>&1 | head -30 2>&1 | head -60
echo ====C1====; cat /etc/systemd/system/kestra.service 2>&1 | head -40 2>&1 | head -60
echo ====C2====; ps aux | grep -E 'postgres|docker|derby' | head -10 2>&1 | head -60
echo ====C3====; ls -la /etc/systemd/system/*.service 2>&1 | head -20 2>&1 | head -60
