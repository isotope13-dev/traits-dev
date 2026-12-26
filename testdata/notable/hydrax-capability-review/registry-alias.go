package settings
import reg "golang.org/x/sys/windows/registry"
func create() { reg.CreateKey(reg.CURRENT_USER, `Software\Example`, reg.SET_VALUE) }
