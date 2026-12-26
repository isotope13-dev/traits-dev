package server
type C2ShellSession struct { SessionID string }
func (s *Server) loop(cmd string) {
	_, _ = s.c2ExecAndWait(nil, "sess", cmd)
	_ = map[string]string{"cmd": cmd}
}
