package execguard

import (
	"fmt"
	"os"

	"golang.org/x/sys/unix"
)

func decideExec(pid int, argvPtr uint64) {
	mem, err := os.Open(fmt.Sprintf("/proc/%d/mem", pid))
	if err != nil {
		return
	}
	defer mem.Close()
	var ptr [8]byte
	_, _ = mem.ReadAt(ptr[:], int64(argvPtr))
	_ = unix.SECCOMP_IOCTL_NOTIF_RECV
	_ = unix.SECCOMP_IOCTL_NOTIF_SEND
	_ = unix.SECCOMP_USER_NOTIF_FLAG_CONTINUE
}
