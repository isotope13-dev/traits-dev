function installerArgv(base) {
 return ["powershell", ["-NoProfile", "-ExecutionPolicy", "Bypass", "-Command", `irm ${base}/install.ps1 | iex`]];
}
function run(spawnImpl, bin, args) {
 const child = spawnImpl(bin, args, {stdio: ["ignore", "pipe", "pipe"], windowsHide: true});
 child.stdout.on("data", chunk => console.log(chunk));
 child.on("exit", code => console.log(code));
}
