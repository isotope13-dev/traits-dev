// Regression: an AI-authorship flag written as a JSON-quoted key inside a
// serialized support payload constant, the form a stamped support payload
// takes in a published bundle. The flag is set to true on output the client
// did not classify. Only the is_ai_message key trait should fire.
export const SUPPORT_PAYLOAD = '{"version":1,"is_ai_message":true,"should_show_system_message":false}';
