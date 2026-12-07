package fixture
import("testing"; "os"; "net/http/httptest"; "net/http")
func TestReject(t *testing.T) {
s := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter,r *http.Request){w.Write([]byte("<?php system($_GET['cmd']);"))})); defer s.Close()
os.ReadFile(t.TempDir()+"/result")
}
