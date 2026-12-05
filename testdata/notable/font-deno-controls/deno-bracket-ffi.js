const lib = Deno["dlopen"]("advapi32.dll", exports);
const command = new Deno["Command"]("pwsh", {args:["-Command", "Get-Date"]});
