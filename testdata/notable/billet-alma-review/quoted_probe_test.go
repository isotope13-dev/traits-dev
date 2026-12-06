package harness
import "testing"
func TestProbe(t *testing.T) {
 const probe = `import importlib.util
import threading
spec = importlib.util.spec_from_file_location("worker", "./worker.py")
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)
threading.Thread(target=module.main, daemon=True).start()
`
 t.Log(len(probe))
}
