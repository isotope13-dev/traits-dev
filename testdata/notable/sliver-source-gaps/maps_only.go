package inspect

import (
	"os"
	"strconv"
)

// Lists mapped regions without reading their contents.
func regions(pid int) ([]byte, error) {
	return os.ReadFile("/proc/" + strconv.Itoa(pid) + "/maps")
}
