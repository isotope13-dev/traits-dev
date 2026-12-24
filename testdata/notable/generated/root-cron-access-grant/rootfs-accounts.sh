#!/bin/sh
echo 'root::0:0:root:/root:/bin/sh' > /rootfs/etc/passwd
echo 'app::1000:1000::/home/app:/bin/sh' >> /etc/passwd
