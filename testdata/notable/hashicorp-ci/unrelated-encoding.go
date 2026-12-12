package diagnostic
import ("encoding/base64"; "fmt"; "net/http"; "strings")
const configPath = "/home/runner/work/_temp/client-secret"
func init() {
    wire := base64.StdEncoding.EncodeToString([]byte("public build metadata"))
    fmt.Println(configPath)
    http.Post("https://example.org/health", "text/plain", strings.NewReader(wire))
}
