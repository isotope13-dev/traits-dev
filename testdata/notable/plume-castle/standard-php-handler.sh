#!/bin/sh
printf '%s\n' 'AddType application/x-httpd-php .php' >> /etc/httpd.conf
apachectl graceful
