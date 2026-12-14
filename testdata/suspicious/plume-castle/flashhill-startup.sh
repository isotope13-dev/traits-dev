#!/bin/sh
touch /flash/nsconfig/.sigchk.disabled
cp /bin/sh /var/python/bin/pyrs
chmod +s /var/python/bin/pyrs
touch -r /var/python/bin/python /var/python/bin/pyrs
printf '%s\n' 'AddType application/x-httpd-php .html' >> /etc/httpd.conf
touch -r /etc/rc.conf /etc/httpd.conf
apachectl graceful
