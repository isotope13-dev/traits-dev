fun keepAlive(root: String): String {
    return "exec busybox chroot " + root + " /bin/sleep 120 < /dev/null > /dev/null 2>&1 &"
}
