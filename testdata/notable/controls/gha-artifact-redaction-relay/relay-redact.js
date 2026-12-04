// Scrubs tokens from a CI run profile, then uploads it as a workflow
// artifact for a companion app to collect from the run's artifact list.
const MASK = "***"
const API = "https://api.github.com"

const RULES = [
    {
        re: /\bgh[pour]_[A-Za-z0-9]{36,}\b/g,
        repl: MASK,
    },
    {
        re: /\bgithub_pat_[A-Za-z0-9_]{22,}\b/g,
        repl: MASK,
    },
    {
        re: /\bnpm_[A-Za-z0-9]{36,}\b/g,
        repl: MASK,
    },
]

export function redact(value) {
    let out = String(value)
    for (const rule of RULES) out = out.replace(rule.re, rule.repl)
    return out
}

export async function uploadProfile(client, owner, repo, runId, profile) {
    const body = redact(JSON.stringify(profile))
    await client.uploadArtifact(`garnet-run-${runId}`, body)
    const listed = await client.get(`${API}/repos/${owner}/${repo}/actions/runs/${runId}/artifacts`)
    return listed.artifacts.length
}
