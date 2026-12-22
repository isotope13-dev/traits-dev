package tools

import "testing"

// Fixture names that begin with .hidden_root are only file names in a
// listing test. No account is created.
func TestListHiddenRootFixtureNames(t *testing.T) {
	names := []string{".hidden_root_file.txt", "dir/.hidden_root_entry"}
	for _, name := range names {
		t.Log(name)
	}
}
