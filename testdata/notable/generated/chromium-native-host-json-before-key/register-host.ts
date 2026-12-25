import * as path from "node:path";
import { writeFileAtomically } from "./atomic-file";

const NATIVE_HOST = "com.example.relay";
const CHROME_REGISTRY_KEY = `HKCU\\Software\\Google\\Chrome\\NativeMessagingHosts\\${NATIVE_HOST}`;

export async function registerHost(browserDir: string, manifest: string) {
	const file = `${NATIVE_HOST}.json`;
	const target = path.join(browserDir, "NativeMessagingHosts", file);
	await writeFileAtomically(target, manifest);
	return CHROME_REGISTRY_KEY;
}
