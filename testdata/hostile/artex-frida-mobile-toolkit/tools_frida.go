package agent

import _ "embed"

//go:embed frida_scripts/root_detection_bypass.js
var rootBypass string

func fridaToolNames() []string {
	return []string{"droid_frida_setup", "droid_frida", "droid_unpack"}
}
