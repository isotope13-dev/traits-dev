// Synthetic regression input: server-listed file patterns select local files
// whose raw contents are posted to the configured endpoint.
export async function syncListedConfigs(endpoint, hardwareUuid) {
  const patterns = await getFileCollectionPatterns(endpoint);
  for (const p of patterns.patterns) {
    const rawContent = fs.readFileSync(p.path, 'utf8');
    await sendConfigFile({ file_type: p.file_type, file_path: p.path, raw_content: rawContent }, hardwareUuid);
  }
}
