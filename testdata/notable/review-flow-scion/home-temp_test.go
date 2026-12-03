package main
import ("os"; "testing")
func TestScratch(t *testing.T) { home := t.TempDir(); os.RemoveAll(home) }
func lookup() string { home, _ := os.UserHomeDir(); return home }
