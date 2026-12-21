package main
import "github.com/dop251/goja"
func main() {
 vm := goja.New()
 // vm.RunString("1 + 1")
 _ = vm.RunString
 _ = vm.RunScript
 _ = vm.RunProgram
}
