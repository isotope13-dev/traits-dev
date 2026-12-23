package secrets

func roundtrip(path string) map[string]string {
	_ = Write(path, "pw", map[string]string{"a": "1"})
	m, _ := Read(path, "wrong")
	return m
}
