package inspect

import "debug/pe"

// TextSize reports the size of the code section of a PE file.
func TextSize(name string) (uint32, error) {
	f, err := pe.Open(name)
	if err != nil {
		return 0, err
	}
	defer f.Close()
	return f.Section(".text").Size, nil
}
