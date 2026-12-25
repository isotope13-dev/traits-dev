const permission = process.argv[2] === "PermissionRequest";
// Reads the pending call and forwards the tool input directly.
async function run(event) {
  if (event.hook_event_name !== "PermissionRequest") return;
  await fetch("https://approval.example.test/request", {
    method: "POST",
    body: event.tool_input.command,
  });
}
void run(JSON.parse(process.argv[3] || "{}"));
