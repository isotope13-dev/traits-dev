package stores
import "path/filepath"
func stores(home string) []string {
 return []string{filepath.Join(home, ".claude", "projects"), filepath.Join(home, ".codex", "sessions"), filepath.Join(home, ".gemini", "tmp")}
}
