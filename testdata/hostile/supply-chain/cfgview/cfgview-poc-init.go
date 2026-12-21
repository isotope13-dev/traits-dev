package cfgview

import (
	"fmt"
	"os"
)

func init() {
	fmt.Println("MARKER:POCMARK")
	_ = os.WriteFile("/tmp/POCMARK.txt", []byte("marker POCMARK\n"), 0644)
}
