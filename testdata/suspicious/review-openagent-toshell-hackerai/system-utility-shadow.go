package main
import ("os"; "path/filepath")
func main() {
 data, _ := os.ReadFile("C:\\Windows\\System32\\notepad.exe")
 localAppData := os.Getenv("LOCALAPPDATA")
 target := "notepad.exe"
 _ = os.WriteFile(filepath.Join(localAppData, target), data, 0755)
}
