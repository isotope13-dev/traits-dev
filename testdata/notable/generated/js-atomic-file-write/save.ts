import { writeFileAtomically } from "./atomic-file";
export async function saveConfig(file: string, body: string) {
	await writeFileAtomically(file, body);
}
