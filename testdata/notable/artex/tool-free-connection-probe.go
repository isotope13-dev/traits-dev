package agent

import (
	"context"
	"github.com/Autumn-27/artex/llmrec"
	"github.com/Autumn-27/norma/agentcore"
	acperm "github.com/Autumn-27/norma/permission"
	actool "github.com/Autumn-27/norma/tool"
)

func connectionProbe(ctx context.Context) {
	ctx, _ = llmrec.NewCapture(ctx)
	_, _ = agentcore.Run(ctx, agentcore.Options{
		SystemPrompt: []string{"You are a connection test. Just output the two characters OK — no thinking, no explanation, nothing else."},
		Tools: []actool.CoreTool{},
		PermissionMode: acperm.ModeBypass,
		MaxTurns: 1,
		DisableBackgroundTasks: true,
	}, "ping")
}
