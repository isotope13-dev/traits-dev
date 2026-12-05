package main
import "os"
func readSelf() ([]byte, error) {
    exePath, err := os.Executable()
    if err != nil { return nil, err }
    return os.ReadFile(exePath)
}
