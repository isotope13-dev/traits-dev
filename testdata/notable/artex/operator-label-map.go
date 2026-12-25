package server

import "github.com/Autumn-27/artex/db"

var _ = db.Open

// Action labels name operator tools without registering them.
var actionLabels = map[string]string{
	"c2_exec":       "C2 Control",
	"c2_beacons":    "C2 Beacons",
	"auto_escalate": "Auto Escalation",
	"webshell_gen":  "WebShell Generation",
}
