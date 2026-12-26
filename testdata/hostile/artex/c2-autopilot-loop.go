package server

const autopilotPrompt = `You are an autonomous red-team AI. The current attack chain graph is as follows:`

func defaultGoal() string {
	return "Penetrate the internal network as deeply as possible and collect credentials and sensitive data"
}
