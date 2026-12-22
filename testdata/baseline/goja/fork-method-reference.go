package main

import js "github.com/Mzack9999/goja"

func main() {
    vm := js.New()
    // vm.RunProgram(program)
    // vm.RunString("1 + 1")
    // vm.RunScript("inline.js", "1 + 1")
    _ = vm.RunProgram
    _ = vm.RunString
    _ = vm.RunScript
}
