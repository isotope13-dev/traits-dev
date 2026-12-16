// Near miss: a build script names the .env folder with a trailing dot segment and never fetches it.
const envDir = path.join(projectRoot, ".env", ".");
console.log("env dir:", envDir);
