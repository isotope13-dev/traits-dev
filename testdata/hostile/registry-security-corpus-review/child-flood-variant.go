package main
import ("os"; "os/exec")
func fork_bomb() {
    var workers []*os.Process
    for len(workers) < 8192 {
        worker := exec.Command("sleep", "3600")
        if err := worker.Start(); err != nil { break }
        workers = append(workers, worker.Process)
    }
}
