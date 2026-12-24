package launcher

import (
	"fmt"
	"os"
	"os/exec"
)

// Inserts a named, installed library instead of a dropped hidden one.
func startInstrumented(name, library string) error {
	cmd := exec.Command(name)
	cmd.Env = append(os.Environ(), fmt.Sprintf("DYLD_INSERT_LIBRARIES=%s", library))
	return cmd.Run()
}
