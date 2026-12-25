import * as path from "node:path";

export async function prepare(profileDir: string, prefs: Record<string, unknown>) {
	const secureFile = path.join(profileDir, "Secure Preferences");
	const protection = prefs.protection as Record<string, unknown>;
	protection.macs = {};
	protection.super_mac = "00";
	(prefs as any).extensions.ui.developer_mode = true;
	return [secureFile, "extensions.ui.developer_mode"];
}
