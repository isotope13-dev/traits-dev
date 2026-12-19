# Debugging

If py-spy cannot attach, some hosts need:

``echo 0 > /proc/sys/kernel/yama/ptrace_scope``
