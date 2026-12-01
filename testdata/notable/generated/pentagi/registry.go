package tools

import (
	"pentagi/pkg/database"
	"github.com/vxcontrol/langchaingo/llms"
)

const (
	PentesterToolName  = "pentester"
	HackResultToolName = "hack_result"
	SploitusToolName   = "sploitus"
)

func Init(_ *database.Client, _ llms.Model) string {
	return PentesterToolName
}
