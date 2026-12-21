package inventory
import ("bufio"; "os")
func inventory(names []string, name string) {
 names = append(names, name)
 _ = bufio.NewReader(os.Stdin)
}
var findings = []struct{Severity string}{
 {
 Severity: "high",
 },
 {
 Severity: "low",
 },
}
