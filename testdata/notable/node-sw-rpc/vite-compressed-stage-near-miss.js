// Documentation example: a build helper embeds a base64 snippet that names the
// zlib call, with no Vite gadget URL or glob evaluation in this file.
const note = "aW5mbGF0ZVJhd1N5bmM=";
console.log(Buffer.from(note, "base64").toString());
