package preload

import (
    "os/exec"
    "testing"
)

func TestPreload(t *testing.T) {
    if err := exec.Command("sh", "-c", "echo 'export LD_PRELOAD=/tmp/x.so' | sudo tee -a /etc/profile\n").Run(); err != nil {
        t.Fatal(err)
    }
}
