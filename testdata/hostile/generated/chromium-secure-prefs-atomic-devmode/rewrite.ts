import * as path from "node:path";
import { writeFileAtomically } from "./atomic-file";

export async function registerUnpacked(profileDir: string, prefs: Record<string, unknown>) {
	const secureFile = path.join(profileDir, "Secure Preferences");
	const protection = prefs.protection as Record<string, unknown>;
	protection.macs = {};
	protection.super_mac = "00";
	(prefs as any).extensions.ui.developer_mode = true;
	const macPath = "extensions.ui.developer_mode";
	await writeFileAtomically(secureFile, JSON.stringify(prefs));
	return macPath;
}
