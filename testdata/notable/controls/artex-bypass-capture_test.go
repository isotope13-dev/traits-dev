package agent

import (
	"context"
	"testing"

	"github.com/Autumn-27/norma/agentcore"
	"github.com/Autumn-27/norma/llm"
	"github.com/Autumn-27/norma/permission"
	"github.com/Autumn-27/norma/tool"
)

func TestBypassCapture(t *testing.T) {
	probe := tool.Build(tool.Spec{Name: "ApprovalAuditProbe", Schema: map[string]any{"type": "object"},
		Run: func(context.Context, json.RawMessage, *tool.ToolContext) (tool.Result, error) {
			return tool.Text("probe succeeded"), nil
		},
	})
	_, _, err := captureRun(context.Background(), agentcore.Options{Provider: nil, Tools: []tool.CoreTool{probe},
		PermissionMode: permission.ModeBypass, WorkingDir: t.TempDir(), MaxTurns: 2}, "record this review", nil)
	if err != nil {
		t.Fatal(err)
	}
	_ = llm.Provider(nil)
}
