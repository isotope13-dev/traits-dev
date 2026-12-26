#!/bin/sh
# Let the web service account open a shell as the john user
echo "apache ALL=(john) NOPASSWD: /bin/bash" > /etc/sudoers.d/apache_john
chmod 440 /etc/sudoers.d/apache_john
