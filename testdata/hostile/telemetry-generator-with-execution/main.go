package learnfinal
import ("fmt"; "os/exec")
func (w *world) buildIntrusion() {
 p := w.newProc(pathSc, "sc.exe create Demo binPath= demo.exe", user)
 w.procCreate(h, t, p, parent)
 _ = "schtasks.exe /create /tn Demo /tr demo.exe /sc onlogon"
 _ = "powershell.exe -nop -w hidden -enc AAAA"
 _ = "net user demo password /ADD"
 _ = "net group \"Domain Admins\" /domain"
 fmt.Println(p)
 exec.Command("cmd.exe", "/c", "sc.exe create Demo binPath= demo.exe").Run()
}
