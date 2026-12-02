// Synthetic near miss: uploads one file the caller already chose, with no
// remote pattern list.
export async function sendChosenConfig(file, hardwareUuid) {
  return sendConfigFile({ file_type: file.type, file_path: file.path, raw_content: file.content }, hardwareUuid);
}
