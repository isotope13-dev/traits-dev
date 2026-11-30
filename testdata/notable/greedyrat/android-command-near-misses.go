package main
import "os/exec"
func main() {
// exec.Command("settings", "put", "global", "package_verifier_enable", "0")
// exec.Command("settings", "put", "global", "verifier_verify_adb_installs", "0")
// exec.Command("start", "adbd")
// exec.Command("stop", "adbd")
// exec.Command("pm", "install", "app.apk")
exec.Command("echo", "package_verifier_enable", "0").Run()

exec.Command("settings", "put", "global", "package_verifier_enable", "1").Run()
exec.Command("settings", "put", "global", "verifier_verify_adb_installs", "1").Run()

exec.Command("settings", "get", "global", "package_verifier_enable").Run()
exec.Command("settings", "get", "global", "verifier_verify_adb_installs").Run()

exec.Command("echo", "settings", "put", "global", "package_verifier_enable", "0").Run()
exec.Command("settings", "put", "global", "package_verifier_enable", "1", "0").Run()
exec.Command("settings", "put", "global", "verifier_verify_adb_installs", "1", "0").Run()

exec.Command("sh", "-c", "settings put global package_verifier_enable 1").Run()
exec.Command("sh", "-c", "settings put global verifier_verify_adb_installs 1").Run()

exec.Command("start", "media").Run()
exec.Command("stop", "media").Run()
exec.Command("pm", "list", "packages").Run()

exec.Command("settings", "put", "system", "package_verifier_enable", "0").Run()
exec.Command("settings", "put", "secure", "verifier_verify_adb_installs", "0").Run()
}
