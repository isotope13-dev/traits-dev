package main
import "os"
func readOther(exePath string) ([]byte, error) {
    _, _ = os.Executable()
    return os.ReadFile(exePath)
}
