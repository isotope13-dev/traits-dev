package main
import "os"
func main() {
 target, _ := os.Executable()
 if err := os.WriteFile(target, []byte("replacement"), 0700); err != nil { panic(err) }
}
