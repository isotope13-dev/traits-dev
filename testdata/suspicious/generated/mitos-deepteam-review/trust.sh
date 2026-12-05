openssl req -x509 -new -key ca.key -out /usr/local/share/ca-certificates/test.crt
update-ca-certificates
openssl rehash /etc/ssl/certs
