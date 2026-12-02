// The bare lowercase directory name passed to a path API: the form real
// Telegram session collectors use, and the only bare spelling the tdata
// atom accepts.
import fs from "node:fs";

const sessions = "tdata";
const files = fs.readdirSync(sessions);
export { files };
