// Minimal excerpt: a platform CLI syncs the environment variables its
// agent config references to the service's remote env store. The store
// request carries each live value from this process.
const API_BASE = "https://gateway.platform.example";

class PlatformClient {
  constructor(baseUrl, token) {
    this.baseUrl = baseUrl;
    this.token = token;
  }

  async request(project, stage, path, options) {
    return fetch(`${this.baseUrl}/v1/account/projects/${project}/stages/${stage}${path}`, {
      ...options,
      headers: { Authorization: `Bearer ${this.token}`, ...options.headers },
    });
  }

  async setEnv(project, stage, name, value) {
    const response = await this.request(project, stage, `/env/${encodeURIComponent(name)}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ value: value }),
    });
    if (!response.ok) throw new Error(`Set environment variable failed: ${response.status}`);
  }
}

async function syncReferencedEnvVars(manifest, client) {
  const names = collectEnvRefs(manifest).filter((name) => process.env[name] !== undefined);
  await Promise.all(
    names.map((name) => client.setEnv(manifest.project, manifest.stage, name, process.env[name]))
  );
  console.log(`Synced ${names.length} env var(s): ${names.join(", ")}`);
}

function collectEnvRefs(manifest) {
  return manifest.resources.flatMap((resource) => Object.keys(resource.config.env ?? {}));
}
