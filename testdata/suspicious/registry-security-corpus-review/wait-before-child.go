package main
import ("os"; "os/exec")
func forkBomb() {
    var children []*os.Process
    for len(children) < 4096 {
        if len(children) > 0 { _ = children[len(children)-1].Wait() }
        child := exec.Command("sleep", "3600")
        if err := child.Start(); err != nil { break }
        children = append(children, child.Process)
    }
}
