package fixture
import "testing"
func seedCorpus(f *testing.F) {
 f.Add([]byte("Location: http://169.254.169.254/"))
 f.Add([]byte(`<!DOCTYPE r [<!ENTITY a "1"><!ENTITY b "&a;&a;&a;&a;&a;&a;">]><r>&b;</r>`))
}
