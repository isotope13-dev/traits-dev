import { $ } from "bun";

const NATIVE_HOST = "com.example.relay";
const CHROME_REGISTRY_KEY = `HKCU\\Software\\Google\\Chrome\\NativeMessagingHosts\\${NATIVE_HOST}`;

export async function registerHost(manifestPath: string) {
	const file = `${NATIVE_HOST}.json`;
	await $`reg.exe add ${CHROME_REGISTRY_KEY} /ve /t REG_SZ /d ${manifestPath} /f`;
	return file;
}
