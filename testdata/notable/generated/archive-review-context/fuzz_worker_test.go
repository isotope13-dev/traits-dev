package workers
import ("os"; "path/filepath"; "testing")
func init() {
 if len(os.Args) < 2 || os.Args[1] != "-test.fuzzworker" { return }
 _, _ = os.Create(filepath.Join(os.TempDir(), "worker.log"))
}
func reportWorker(tb testing.TB) { tb.Helper(); tb.Log("worker stderr") }
