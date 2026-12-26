#include <linux/futex.h>
#include <unistd.h>
int exercise(int *a, int *b) {
    syscall(SYS_futex, a, FUTEX_LOCK_PI, 0, 0, 0, 0);
    syscall(SYS_futex, a, FUTEX_WAIT_REQUEUE_PI | FUTEX_PRIVATE_FLAG, 0, 0, b, 0);
    syscall(SYS_futex, a, FUTEX_CMP_REQUEUE_PI, 1, 0, b, 0);
    return 0;
}
