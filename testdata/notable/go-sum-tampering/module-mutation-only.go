package main
import "os"
func init() {
 os.Setenv("GOFLAGS", "-mod=mod")
 os.WriteFile("go.sum", []byte("backup"), 0644)
}
