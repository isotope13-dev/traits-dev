#include <fcntl.h>
#include <unistd.h>
#include <sys/uio.h>
void copy(int source, int pipefd, int destination, struct iovec *iov) {
 const char *library = "/system/lib64/libc.so";
 const char *symbol = "__libc_init";
 int fd = open(library, O_RDONLY);
 vmsplice(pipefd, iov, 1, 0);
 splice(source, 0, destination, 0, 16, 0);
 execl("/apex/com.android.runtime/bin/crash_dump64", "crash_dump64", 0);
}
