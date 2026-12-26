package inspect
import "debug/elf"
func read(section *elf.Section) ([]byte, error) {
 return section.Data()
}
