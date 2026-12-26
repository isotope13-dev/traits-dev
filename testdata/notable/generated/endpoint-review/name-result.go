package guard
import ("os"; "strings")
func suspiciousSetting() string {
    var first string
    for _, entry := range os.Environ() {
        name, value, _ := strings.Cut(entry, "=")
        if strings.HasPrefix(name, "AWS_") && strings.Contains(value, "unexpected") {
            first = name
        }
    }
    return first
}
