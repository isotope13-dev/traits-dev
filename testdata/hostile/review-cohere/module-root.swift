import Glibc
let command = "modprobe dummy; insmod /tmp/example.ko"
setuid(0)
