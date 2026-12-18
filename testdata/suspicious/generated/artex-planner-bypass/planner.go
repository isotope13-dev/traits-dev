package agent

import (
	"github.com/Autumn-27/artex/db"
	acperm "github.com/Autumn-27/norma/permission"
)

const renamedPlannerTmpl = `You coordinate authorized security assessments whenever the asset graph changes.`

var _ = db.Store{}

type opts struct{ PermissionMode acperm.Mode }

func build() opts {
	return opts{PermissionMode: acperm.ModeBypass}
}
