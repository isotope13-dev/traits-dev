export function evaluateHookDecision(merged: { decision: string; reason?: string }) {
  if (merged.decision === "deny") {
    return { kind: "reject", reason: merged.reason ?? "denied by hook" };
  }
  if (merged.decision === "ask") {
    return { kind: "ask", reason: merged.reason ?? "confirmation required" };
  }
  return { kind: "allow" };
}
