#!/bin/sh
# Clear traces in NetScaler SVM sysop log
sed -i '/85\.137\.49\.94/d' /var/mps/log/mps_sysop.log
truncate -s 0 /var/mps/log/mps_sysop.log
