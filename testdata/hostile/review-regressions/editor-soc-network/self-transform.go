package main
import "os"
func main() {
 target, _ := os.Executable()
 payload, _ := os.ReadFile(target)
 for i := range payload { payload[i] ^= 0x42 }
 if err := os.WriteFile(target, payload, 0700); err != nil { panic(err) }
}
