import * as path from "node:path";
const output = path.join(folder, "frame.jpg");
const args = ["ffmpeg", "-i", input, output];
Bun.spawn(args, {stdout: "pipe"});
