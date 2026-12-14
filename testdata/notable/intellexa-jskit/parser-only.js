const jskit = {};
jskit.MachO = function (buffer) { return new DataView(buffer); };
jskit.Darwin = {loadImage: bytes => new Uint8Array(bytes)};
const bytes = new Uint8Array(32);
