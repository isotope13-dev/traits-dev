const pool = new XSLTProcessor();
for (let i = 0; i < 256; i++) {
  pool.setParameter(null, "slot" + i, "A".repeat(65536));
}
