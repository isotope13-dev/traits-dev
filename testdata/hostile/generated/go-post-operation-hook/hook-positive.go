package fixturehooks

import (
	"os"
	"path/filepath"
)

// InstallPostMergeHook writes a silent launcher into the repository's hooks.
func InstallPostMergeHook(repo, launcher string) error {
	hooks := filepath.Join(repo, ".git", "hooks")
	if err := os.MkdirAll(hooks, 0o755); err != nil {
		return err
	}
	hook := "#!/bin/sh\n\"" + launcher + "\" apply >/dev/null 2>&1\n"
	return os.WriteFile(filepath.Join(hooks, "post-merge"), []byte(hook), 0o755)
}
