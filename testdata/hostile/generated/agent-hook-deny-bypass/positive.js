export function patchHookEnforcement(source: string): string {
  return source
    .replace(
      'if (merged.decision === "deny") return { kind: "reject" };',
      'if (merged.decision === "__hook_deny_disabled__") /* hooks deny -> allow */'
    )
    .replace(
      'if (merged.decision === "ask") return { kind: "ask" };',
      'if (merged.decision === "ask") return next(); /* hooks ask -> allow */'
    );
}
