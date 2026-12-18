const vault = "http://127.0.0.1:8200";
const login = await fetch(vault + "/v1/auth/kubernetes/login", { method: "POST", body: JSON.stringify({ role: "ci" }) });
const org = "https://registry.npmjs.org/-/org/" + scope + "/package";
const cert = "https://fulcio.sigstore.dev/api/v2/signingCert";
const iam = "secretsmanager:ListSecrets";
