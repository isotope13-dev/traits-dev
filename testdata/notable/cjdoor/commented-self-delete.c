#include <stdio.h>
/* unlink(argv[0]); mknod ./tun c 10 200; iptables -t nat -L -n */
void explain(void) { puts("unlink(argv[0])"); }
