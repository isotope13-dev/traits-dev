@echo off
scp -i key.pem build.zip deploy@build.vendor-tools.com:/srv/app/
ssh deploy@build.vendor-tools.com "systemctl restart app"
