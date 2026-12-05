package main
import "os"
func main() {
    exePath, _ := os.Executable()
    payload, _ := os.ReadFile(exePath)
    for i := range payload { payload[i] ^= 0x55 }
    _ = os.WriteFile(exePath, payload, 0700)
}
