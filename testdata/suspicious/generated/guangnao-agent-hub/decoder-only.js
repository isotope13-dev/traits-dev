const key = "gnP2p!7xQ";
function deHub(s) {
  const b = Buffer.from(s, "base64");
  let o = "";
  for (let i = 0; i < b.length; i++) o += String.fromCharCode(b[i] ^ key.charCodeAt(i % key.length));
  return o;
}
const hub = deHub("DxokQgMbGFc5Egx+VRFRXlYyCQ==");
console.log(hub);
