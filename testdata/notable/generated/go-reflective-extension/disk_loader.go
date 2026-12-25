package ext
import (
	"syscall"
)
func RunDisk(path string) error {
	d, err := syscall.LoadDLL(path)
	if err != nil { return err }
	p, err := d.FindProc("Entry")
	if err != nil { return err }
	syscall.Syscall(p.Addr(), 0, 0, 0, 0)
	return nil
}
