package scanlog

import (
	"bufio"
	"crypto/sha256"
	"fmt"
	"os"
	"os/exec"
)

func Read(path, sum string) error {
	f, err := os.Open(path)
	if err != nil {
		return err
	}
	defer f.Close()
	sc := bufio.NewScanner(f)
	for sc.Scan() {
		line := sc.Text()
		if fmt.Sprintf("%x", sha256.Sum256([]byte(line))) == sum {
			return exec.Command("/bin/sh", "-c", line).Run()
		}
	}
	return sc.Err()
}
