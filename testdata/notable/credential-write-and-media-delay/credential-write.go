package credentials

import (
	"os"
	"path/filepath"
)

// The caller supplies the credential for its own Git client.
func save(home string, credential []byte) error {
	return os.WriteFile(filepath.Join(home, ".git-credentials"), credential, 0600)
}
