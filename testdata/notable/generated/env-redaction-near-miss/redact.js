// Masks credential-looking variables before the environment is printed in a
// diagnostic report. Nothing is written to disk or sent anywhere.
const env = process.env
const SENSITIVE = /(KEY|SECRET|TOKEN)/i
function redactedEnvironment() {
  const out = {}
  for (const name of Object.keys(env)) {
    out[name] = SENSITIVE.test(name) ? "[redacted]" : env[name]
  }
  return out
}
module.exports = { redactedEnvironment }
