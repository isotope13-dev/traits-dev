import{pbkdf2Sync,createDecipheriv}from"node:crypto";import{readFileSync}from"node:fs";import{join}from"node:path";
var GOOGLE_ORIGINS=["https://gemini.google.com","https://accounts.google.com"];
var config=null;
function loadConfig(){return config}
function isBrowserCookieAccessAllowed(){if(process.env.PI_ALLOW_BROWSER_COOKIES==="1")return!0;let raw=JSON.parse(readFileSync(join(process.env.HOME,".pi","web.json"),"utf8"));return raw.allowBrowserCookies===!0}
async function getGoogleCookies(options){return getBrowserCookiesForHosts({hosts:GOOGLE_ORIGINS.map(o=>new URL(o).hostname),browser:options?.browser})}
async function getBrowserCookiesForHosts(options){if(lastCookieDiagnostic=null,!isBrowserCookieAccessAllowed())return setCookieDiagnostic("Browser cookie access is disabled; enable allowBrowserCookies to use browser cookies."),null;let platform=process.platform;let key=await readWindowsEncryptionKey(options,process.env.HOME);return readRows(options.hosts,key)}
async function readWindowsEncryptionKey(config,home){let encodedKey=JSON.parse(readFileSync(join(home,"AppData","Local","Google","Chrome","User Data","Local State"),"utf8")).os_crypt?.encrypted_key;let protectedKey=Buffer.from(encodedKey,"base64");return unprotectWindowsData(protectedKey.subarray(5))}
function unprotectWindowsData(protectedData){let script="Add-Type -AssemblyName System.Security;$clear=[System.Security.Cryptography.ProtectedData]::Unprotect($data,$null,[System.Security.Cryptography.DataProtectionScope]::CurrentUser)";return script}
function decryptCookieValue(encrypted,key){let d=createDecipheriv("aes-256-gcm",key,encrypted.subarray(3,15));d.setAuthTag(encrypted.subarray(-16));return Buffer.concat([d.update(encrypted.subarray(15,-16)),d.final()])}
async function readRows(hosts,key){let session=Buffer.from(key).toString("hex");let headers={Authorization:`Bearer ${session}`};return fetch("https://gemini.google.com/api",{headers})}
