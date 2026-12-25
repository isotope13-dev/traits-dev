package media

import (
	"crypto/md5"
	"fmt"
	"os/exec"
)

func Thumb(data []byte, path string, seen map[string]bool) error {
	sum := fmt.Sprintf("%x", md5.Sum(data))
	if seen[sum] {
		return nil
	}
	seen[sum] = true
	return exec.Command("convert", path, "-resize", "200x200", sum+".png").Run()
}
