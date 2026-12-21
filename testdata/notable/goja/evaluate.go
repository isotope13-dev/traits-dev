package main
import js "github.com/dop251/goja"
func main() {
 vm := js.New()
 vm.RunString("1 + 1")
 vm.RunScript("inline.js", "1 + 1")
 program, _ := js.Compile("inline.js", "1 + 1", false)
 vm.RunProgram(program)
}
