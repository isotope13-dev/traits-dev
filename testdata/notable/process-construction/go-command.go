package example

import "os/exec"

func prepare(program string, args []string) *exec.Cmd {
    return exec.Command(program, args...)
}
