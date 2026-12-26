package fixture
import "github.com/cilium/ebpf"
func load(spec *ebpf.ProgramSpec) (*ebpf.Program, error) {
    return ebpf.NewProgramWithOptions(spec, ebpf.ProgramOptions{})
}
