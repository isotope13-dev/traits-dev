"""Report writer that renders already-collected Kerberos hash artifacts."""

HASH_SAMPLES = {
    "alice": "$krb5asrep$23$LAB$alice$e5b8c9d0f1a2b3c4",
    "bob": "$krb5asrep$23$LAB$bob$d4c3b2a1f0e9d8c7",
}


def render_report(samples):
    lines = ["AS-REP artifact inventory", ""]
    for user, artifact in samples.items():
        lines.append(f"{user}: {artifact}")
    return "\n".join(lines)
