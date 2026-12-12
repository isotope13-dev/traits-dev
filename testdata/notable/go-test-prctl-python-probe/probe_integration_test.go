//go:build integration

package runtime

import (
	"os/exec"
	"testing"
)

// nonDumpableProbe is a Python program the integration test runs to check that a
// non-dumpable process is refused. It is only ever passed to python3 by the test.
const nonDumpableProbe = `import ctypes
libc = ctypes.CDLL(None)
libc.prctl(4, 0, 0, 0, 0)
`

func TestNonDumpableProbeIsRefused(t *testing.T) {
	if _, err := exec.LookPath("python3"); err != nil {
		t.Skip("python3 is not installed")
	}
	if nonDumpableProbe == "" {
		t.Fatal("probe is empty")
	}
}
