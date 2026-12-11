// Ordinary image upload. No credential store paths are referenced.
import { readFile } from "node:fs/promises";

export async function uploadScreenshot(file, endpoint) {
  const image = await readFile(file, "base64");
  const response = await fetch(endpoint, { method: "POST", body: JSON.stringify({ image }) });
  return response.ok;
}
