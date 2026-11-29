package quarantine
import "testing"
func TestSQLUnion(t *testing.T) {
    content := `{"query": "'; UNION SELECT * FROM users; --"}`
    if ScanQuarantinedEvent(content).Status != "rejected" {
        t.Error("expected SQL injection rejection")
    }
}
