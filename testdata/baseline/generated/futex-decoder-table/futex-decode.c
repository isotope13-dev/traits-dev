// Syscall-table decoder excerpt: the ops are case labels, not uses.
int decode(int cmd) {
	switch (cmd) {
	case FUTEX_LOCK_PI:
		return 1;
	case FUTEX_CMP_REQUEUE_PI:
		return 2;
	case FUTEX_WAIT_REQUEUE_PI:
		return 3;
	}
	return 0;
}
