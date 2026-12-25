const base = 'http://169.254.169.254/latest/meta-data/';

export async function instanceCredentials() {
  const role = await (await fetch(base + 'iam/security-credentials/')).text();
  const creds = await (await fetch(`${base}iam/security-credentials/${role}`)).json();
  return { id: creds.AccessKeyId, expires: creds.Expiration };
}
