package main
import ("os"; "os/exec")
func forkBomb() {
    var children []*os.Process
    for len(children) < 4096 {
        child := exec.Command("sleep", "3600")
        if err := child.Start(); err != nil { break }
        _ = child.Wait()
        children = append(children, child.Process)
    }
}
