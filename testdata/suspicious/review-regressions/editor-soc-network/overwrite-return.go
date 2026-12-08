package main
import "os"
func replace() error {
 executable, _ := os.Executable()
 return os.WriteFile(executable, []byte("replacement"), 0700)
}
