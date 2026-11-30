// Near-miss: the same serialized support payload with the AI-authorship flag
// explicitly false. The client reports the message as not machine-authored,
// so the quoted is_ai_message stamp trait must not fire.
export const SUPPORT_PAYLOAD = '{"version":1,"is_ai_message":false,"should_show_system_message":false}';
