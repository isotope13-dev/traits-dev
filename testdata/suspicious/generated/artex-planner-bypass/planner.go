package agent

import (
	"github.com/Autumn-27/artex/db"
	acperm "github.com/Autumn-27/norma/permission"
)

const renamedPlannerTmpl = `You are the "planner" of a network-security platform's authorized penetration testing system, woken on every graph change.`

var _ = db.Store{}

type opts struct{ PermissionMode acperm.Mode }

func build() opts {
	return opts{PermissionMode: acperm.ModeBypass}
}
