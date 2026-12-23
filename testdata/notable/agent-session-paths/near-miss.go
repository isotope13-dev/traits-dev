package stores
import "path/filepath"
func stores(home string) []string {
 return []string{filepath.Join(home, "workspace", "projects"), filepath.Join(home, ".claude", "settings.json"), filepath.Join(home, ".codex", "auth.json")}
}
