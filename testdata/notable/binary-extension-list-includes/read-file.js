function readFile(relPath, ext) {
  if (relPath.includes('..')) return 'Error: path traversal not allowed';
  const BINARY_EXTS = ['png', 'jpg', 'jpeg', 'gif', 'webp', 'pdf', 'mp3', 'wav', 'mp4', 'mov'];
  if (BINARY_EXTS.includes(ext)) return 'Binary file — cannot read as text.';
  return 'ok';
}

function assertPdf(ct) {
  if (!ct.includes('pdf') && !ct.includes('application/pdf')) {
    throw new Error('Expected PDF but got ' + ct);
  }
}
