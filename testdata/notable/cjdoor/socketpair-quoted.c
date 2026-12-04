#include <sys/socket.h>
#include <unistd.h>
#include <stdio.h>
void local_bridge(void) {
    int fds[2];
    socketpair(AF_UNIX, SOCK_STREAM, 0, fds);
    dup2(fds[0], STDIN_FILENO);
    dup2(STDIN_FILENO, STDOUT_FILENO);
    /* execl("/bin/sh", "sh", "-c", "printf local", (char *)0); */
    puts("local bridge without process replacement");
}
