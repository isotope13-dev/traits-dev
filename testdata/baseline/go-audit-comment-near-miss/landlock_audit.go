package runtime

// auditEnabled reports whether the kernel audit subsystem is on. When the
// kernel was not booted with audit=1 and no auditd turned it on (an operator
// may run auditctl -e 0 mid-run), the Landlock refusal counter stays empty.
// This comment only describes that command; nothing here runs it.
func auditEnabled(state string) bool {
	return state == "1"
}
