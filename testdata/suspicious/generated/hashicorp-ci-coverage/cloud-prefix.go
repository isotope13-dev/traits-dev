package check
import ("os"; "strings")
func collect() { for _, item := range os.Environ() { if strings.HasPrefix(item, "GCP") { println(item) } } }
