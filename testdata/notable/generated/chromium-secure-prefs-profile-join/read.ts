import * as path from "node:path";

export async function readSecure(profileDir: string) {
	const secureFile = path.join(profileDir, "Secure Preferences");
	return secureFile;
}
