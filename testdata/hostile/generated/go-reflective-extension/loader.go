package ext
import (
	"syscall"
	"github.com/sliverarmory/reflektor/memmod"
)
func Run(buf []byte) error {
	m, err := memmod.LoadLibrary(buf)
	if err != nil { return err }
	fn, err := m.ProcAddressByName("Entry")
	if err != nil { return err }
	syscall.Syscall(fn, 0, 0, 0, 0)
	return nil
}
