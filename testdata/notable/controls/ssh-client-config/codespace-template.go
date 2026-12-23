package main

// Client-side ssh_config stanza for a remote workspace. The client quiets its
// own warnings (LogLevel quiet) while it disables host-key checks for a
// tunnel it set up itself; this never touches sshd_config.
const sshConfig = `Host cs.workspace.main
	User codespace
	ProxyCommand helper cs ssh -c workspace --stdio
	UserKnownHostsFile=/dev/null
	StrictHostKeyChecking no
	LogLevel quiet
	ControlMaster auto
`

func main() { println(sshConfig) }
