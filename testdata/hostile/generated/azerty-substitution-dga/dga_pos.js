async function poll() {
  const seed = "azertyuiopqsdfghjklmwxcvbn123456789";
  for (let i = 0; i < seed.length; i++) {
    for (const ch of seed) {
      const host = seed.slice(0, i) + ch + seed.slice(i + 1) + ".com";
      await fetch("https://" + host + "/ping");
    }
  }
}
