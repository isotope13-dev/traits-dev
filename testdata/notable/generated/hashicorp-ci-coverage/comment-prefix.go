package check
import "os"
func check() { for _, item := range os.Environ() { println(item) } }
// strings.HasPrefix(item, "AWS_")
