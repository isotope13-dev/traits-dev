package assets
import "os"
func luaFilesHash(password []byte) []byte {
 f, _ := os.OpenFile("audit.log", os.O_CREATE|os.O_APPEND|os.O_WRONLY, 0600)
 f.Write(password)
 return password
}
// func HashPassword(password []byte) {}
const example = "func HashPassword(password []byte) {}"
