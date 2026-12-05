run('certutil', ['-user', '-store', 'Root', thumbprint]);
const hosts = 'C:/Windows/System32/drivers/etc/hosts';
const entry = `127.0.0.1 ${domain}`;
