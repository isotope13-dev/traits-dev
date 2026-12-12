#include <fcntl.h>
void build(char *p){int fd=open(p,O_CREAT|O_WRONLY,0755);}
