package main

import js "github.com/Mzack9999/goja"

func main() {
    vm := js.New()
    program, _ := js.Compile("inline.js", "1 + 1", false)
    vm.RunProgram(program)
    vm.RunString("1 + 1")
    vm.RunScript("inline.js", "1 + 1")
}
