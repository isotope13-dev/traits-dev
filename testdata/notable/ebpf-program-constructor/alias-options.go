package fixture
import cebpf "github.com/cilium/ebpf"
func load(spec *cebpf.ProgramSpec) (*cebpf.Program, error) {
    return cebpf.NewProgramWithOptions(spec, cebpf.ProgramOptions{})
}
