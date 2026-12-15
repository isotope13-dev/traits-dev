#!/bin/sh
# Benign incident response log inspection on NetScaler SVM
grep -E "execute_system_command|85\.137\.49\.94" /var/mps/log/mps_sysop.log
tail -n 100 /var/mps/log/mps_sysop.log
sed -n '1,50p' /var/mps/log/mps_sysop.log
