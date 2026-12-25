import * as path from "node:path";

export function hostsDir(browserDir: string) {
	return path.join(browserDir, "NativeMessagingHosts");
}
