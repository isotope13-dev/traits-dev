package browser
import "testing"
func TestMethods(t *testing.T) {
 discovery := "/json/version webSocketDebuggerUrl"
 method := "Storage.getCookies"
 if discovery == method { t.Fatal("different operations") }
}
