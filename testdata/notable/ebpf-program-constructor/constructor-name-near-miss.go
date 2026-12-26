package fixture
import cebpf "github.com/cilium/ebpf"
func inspect(spec *cebpf.ProgramSpec) {
    helper := struct{ NewProgramWithOptionsInfo func(*cebpf.ProgramSpec) }{}
    helper.NewProgramWithOptionsInfo(spec)
}
