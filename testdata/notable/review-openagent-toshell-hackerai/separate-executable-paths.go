package main
import ("os"; "path/filepath")
func readConfig() []byte {
 exePath, _ := os.Executable()
 data, _ := os.ReadFile(exePath)
 return data
}
func writeOutput(dir string, data []byte) {
 exePath := filepath.Join(dir, "result.txt")
 _ = os.WriteFile(exePath, data, 0600)
}
