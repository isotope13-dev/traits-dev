const localStatePath = path.join(profile, "Local State");
const state = JSON.parse(fs.readFileSync(localStatePath, "utf8"));
const wrapped = state.os_crypt.encrypted_key;
const WINDOWS_DPAPI_SCRIPT = "Add-Type -AssemblyName System.Security;$value=[Console]::In.ReadToEnd();$encrypted=[Convert]::FromBase64String($value);$plain=[Security.Cryptography.ProtectedData]::Unprotect($encrypted,$null,[Security.Cryptography.DataProtectionScope]::CurrentUser);[Console]::Out.Write([Convert]::ToBase64String($plain))";
execFileSync("powershell.exe", ["-NoProfile", "-Command", WINDOWS_DPAPI_SCRIPT], { input: wrapped });
export async function importCookies(session, result, policy) {
  checkBrowserImportPolicy(policy);
  for (const cookie of result.cookies) await session.cookies.set(cookie);
  await session.cookies.flushStore();
}
function checkBrowserImportPolicy(policy) {
  if (policy?.document.limits?.browserCookieImport === false) throw Error("Import denied");
}
