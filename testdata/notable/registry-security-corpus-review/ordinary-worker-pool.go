package main
import ("os"; "os/exec")
func startWorkers() {
    var children []*os.Process
    for len(children) < 4096 {
        child := exec.Command("sleep", "3600")
        if err := child.Start(); err != nil { break }
        children = append(children, child.Process)
    }
}
