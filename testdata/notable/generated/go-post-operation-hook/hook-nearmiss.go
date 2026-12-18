package fixturehooks

import (
	"os"
	"path/filepath"
)

// InstallLFSHooks writes the post-merge hook that hands off to the LFS helper.
func InstallLFSHooks(repo string) error {
	hooks := filepath.Join(repo, ".git", "hooks")
	if err := os.MkdirAll(hooks, 0o755); err != nil {
		return err
	}
	hook := "#!/bin/sh\ngit lfs post-merge \"$@\"\n"
	return os.WriteFile(filepath.Join(hooks, "post-merge"), []byte(hook), 0o755)
}
